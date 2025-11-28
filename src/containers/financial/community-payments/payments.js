import React from 'react';
import {
  View,
  SafeAreaView,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  BackHandler,
  RefreshControl,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import {createFilter} from 'react-native-search-filter';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {styles} from '../../../assets/global-css/financial';
import {apiService} from '../../../services/api.service';
import ApiLoader from '../../../shared/components/ui/api-loader';
import moment from 'moment';
import {Card} from 'react-native-elements';
import {AppStorage} from '../../../services/async-storage';
import PaymentModal from '../../../shared/components/ui/modal/payment-modal';
import {ReactNativeNumberFormat} from '../../../shared/components/functional/currency-formatter';
class Payments extends React.Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      search: '',
      accountDetails: [],
      accountsList: [],
      accountsListArr: [],
      showModal: false,
      transactionDetail: {},
      page: 1,
      limit: 4,
      loadMore: false,
      isRefreshing: false,
      ClientId: '',
      isLoading: false,
      enableOnreach: true,
    };
  }

  UNSAFE_componentWillMount() {
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        let touchableInactive = false;
        if (!touchableInactive) {
          this.touchableInactive = true;
          if (this.focusBackHandler) {
            this.focusBackHandler.remove();
          }
          this.focusBackHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            this.handleBackButtonClick.bind(this),
          );
        }
      },
    );
  }

  componentWillUnmount() {
    this.focusBackHandler?.remove();
    this.focusListener();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };

  componentDidMount = () => {
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        let response = await AppStorage.getToken();
        let clientId = response.data.ClientId;
        this.setState({
          ClientId: clientId,
        });
        this.getTransactionDetails();
      },
    );
  };

  filterList = () => {
    if (this.state.accountsList !== null) {
      this.setState({
        search: '',
        accountsListArr: this.state.accountsList,
      });
    }
  };

  TransactionDetails = (item, index) => {
    console.log('payment item value', item);
    this.toggleLoader(true);
    this.setState({
      // showModal: true,
      transactionDetail: item,
      listIndex: index,
    });
    if (this.state.transactionDetail) {
      this.setState({
        showModal: true,
      });
      this.toggleLoader(false);
    } else {
      this.toggleLoader(false);
    }
  };

  getTransactionDetails = () => {
    this.state.page = 1;
    this.state.accountsListArr = [];
    this.state.accountDetails = [];

    let data = {
      ClientId: this.state.ClientId,
    };
    this.toggleLoader(true);
    apiService.post('GETPAYMENTDETAILS', data).then(
      (response) => {
        if (response.status == 200) {
          this.toggleLoader(false);
          this.setState({
            accountsList: response.data.ClientTransactionDetails,
          });
          if (this.state.accountsList !== null) {
            this.paginate(
              this.state.accountsList,
              this.state.page,
              this.state.limit,
            );
          }
        }
      },
      (error) => {
        this.toggleLoader(false);
        if (error) {
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => this.props.navigation.navigate('Login'),
              },
            ]);
          } else {
            Alert.alert('Warning!', error, [
              {
                text: 'OK',
              },
            ]);
          }
        }
      },
    );
  };

  searchUpdated(term) {
    if (term == '') {
      this.setState({enableOnreach: true});
    } else {
      this.setState({enableOnreach: false});
    }
    if (this.state.accountsList !== null) {
      this.setState({
        accountsListArr: this.state.accountsList.filter(
          createFilter(term, KEYS_TO_FILTERS),
        ),
      });
    }
  }

  hideTransactionModal = () => {
    this.setState({showModal: false});
  };

  onScrollHandler = () => {
    this.paginate(this.state.accountsList, this.state.page, this.state.limit);
  };

  paginate = (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size,
    );
    if (loadMoreData.length !== 0) {
      this.state.accountsListArr.push(...loadMoreData);
      this.setState({page: this.state.page + 1, loadMore: false});
    } else {
      this.setState({loadMore: false});
    }
  };

  _renderFooter = () => {
    if (!this.state.loadMore) return null;
    return (
      <View style={PaymentsStyles.loaderView}>
        <ActivityIndicator animating size="large" color="#0288d5" />
        {alert('')}
      </View>
    );
  };

  onRefresh = () => {
    this.setState({isRefreshing: true});
    if (this.state.accountsListArr?.length !== 0) {
      this.componentDidMount();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };
  render() {
    const {isLoading, accountsListArr} = this.state;
    return (
      <SafeAreaView style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.innerContainer}>
          {this.state.transactionDetail !== {} ? (
            <PaymentModal
              showModal={this.state.showModal}
              onClose={() => this.hideTransactionModal()}
              transaction={this.state.transactionDetail}
              navigation={this.props.navigation}
            />
          ) : null}

          {accountsListArr?.length > 0 ? (
            <FlatList
              data={accountsListArr}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View style={styles.listItemContainer}>
                  <Card>
                    <View style={styles.viewAccountType}>
                      <Text style={styles.transactionDateTitle}>
                        Payment Amount
                      </Text>
                      <Text style={styles.transactionDate}>
                        {/* ${item.TransactionAmount} */}
                        {item.TransactionAmount >= 0 ? (
                          <ReactNativeNumberFormat
                            value={item.TransactionAmount}
                          />
                        ) : (
                          <Text>
                            (
                            <ReactNativeNumberFormat
                              value={item.TransactionAmount}
                            />
                            )
                          </Text>
                        )}
                      </Text>
                    </View>
                    <View style={styles.viewAccountType}>
                      <Text style={styles.transactionDateTitle}>
                        Payment Date
                      </Text>
                      <Text style={styles.transactionDate}>
                        {moment(item.TransactionDate).format(
                          'MM/DD/YYYY hh:mm A',
                        )}
                      </Text>
                    </View>

                    <View style={styles.viewAccountType}>
                      <Text style={styles.transactionDateTitle}>
                        Payment Status
                      </Text>
                      <Text style={styles.transactionDate}>
                        {item.TransactionStatus === 1 ? 'Success' : 'Failed'}
                      </Text>
                    </View>
                    <View style={styles.viewAccountType}>
                      <Text style={styles.transactionDateTitle}>Details</Text>

                      <TouchableOpacity
                        onPress={() => this.TransactionDetails(item, index)}
                        style={styles.transactionDate}>
                        <Image
                          style={PaymentsStyles.infoImage}
                          source={require('../../../assets/images/information.png')}
                        />
                      </TouchableOpacity>
                    </View>
                  </Card>
                </View>
              )}
              // onEndReached={enableOnreach ? this.onScrollHandler : null}
              ListFooterComponent={this._renderFooter}
              onEndReachedThreshold={0.5}
              refreshControl={
                <RefreshControl
                  refreshing={this.state.isRefreshing}
                  onRefresh={this.onRefresh}
                />
              }></FlatList>
          ) : (
            <View style={PaymentsStyles.transView}>
              <Text>There are no transaction details </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}
export default Payments;

const PaymentsStyles = StyleSheet.create({
  loaderView: {
    width: '100%',
    height: '100%',
    backgroundColor: 'red',
  },
  infoImage: {
    height: hp('2.3%'),
    width: wp('4.5%'),
    resizeMode: 'contain',
  },
  transView: {
    height: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
