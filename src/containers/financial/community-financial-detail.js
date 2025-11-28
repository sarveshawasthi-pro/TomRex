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
import SearchBar from 'react-native-dynamic-search-bar';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {styles} from '../../assets/global-css/financial';
import {apiService} from '../../services/api.service';
import Header from '../../shared/components/ui/header';
import Footer from '../../shared/components/ui/footer';
// import TransactionModal from '../../shared/components/ui/modal/transaction-modal';
import CommunityTransactionModal from '../../shared/components/ui/modal/community-transaction-modal';
import ApiLoader from '../../shared/components/ui/api-loader';
import moment from 'moment';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {ReactNativeNumberFormat} from '../../shared/components/functional/currency-formatter';
import {Card} from 'react-native-elements';
import {AppStorage} from '../../services/async-storage';
const colors = ['#F7F7F7', '#FFFFFF'];
const KEYS_TO_FILTERS = [
  'TransactionDate',
  'TransactionAmount',
  'TransactionType',
  'Service',
  'CurrentBalance',
];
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

  componentDidMount = async () => {
    let response = await AppStorage.getToken();
    let clientId = response.data.ClientId;
    this.setState({
      ClientId: clientId,
    });
    this.communityFinancialAccDetail();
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

  communityFinancialAccDetail = () => {
    this.toggleLoader(true);
    this.state.page = 1;
    this.state.accountsListArr = [];
    this.state.accountDetails = [];
    let FinancialAccountDetails =
      this.props.route.params.FinancialAccountDetails;
    let FinancialAccountId = FinancialAccountDetails.ClientProgramEnrollmentId;
    this.state.accountDetails.push(FinancialAccountDetails);
    let data = {
      ClientProgramEnrollmentId: FinancialAccountId,
      ClientId: this.state.ClientId,
      ClientCommunityFinancialsId: -1,
    };
    apiService.post('COMMUNITYACCOUNTDETAIL', data).then(
      (response) => {
        console.log('comunity financial transaction detail', response.data);
        if (response.status == 200) {
          this.toggleLoader(false);
          // this.state.accountsList.sort((a, b) => {
          //   if (a.TransactionType > b.TransactionType) {
          //     return 1;
          //   }
          //   if (a.TransactionType < b.TransactionType) {
          //     return -1;
          //   }
          //   return 0;
          // });
          this.setState({
            accountsList: response.data.ClientCommunityFinancialDetails,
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
      <View style={{width: '100%', height: '100%', backgroundColor: 'red'}}>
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
    console.log('array after search', this.state.accountsListArr);
    const {isLoading, accountsListArr, enableOnreach} = this.state;
    const TextBold = (props) => (
      <Text style={{fontWeight: 'bold'}}>{props.text}</Text>
    );
    return (
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.viewHeader}>
          <Header
            drawerIcon={true}
            messageIcon={true}
            bellIcon={true}
            navigation={this.props.navigation}
          />
        </View>
        <View elevation={1} style={styles.innerMainView}>
          {this.state.accountDetails.map((item, index) => {
            return (
              <View key={index} style={payStyles.descView}>
                <Text style={{fontSize: hp('2.1%')}}>
                  <TextBold text={'Accounts'} /> : {item.Description}{' '}
                </Text>
                <Text style={{fontSize: hp('2.1%')}}>
                  <TextBold text={'Current Balance'} /> :{' '}
                  {item.Balance >= 0 ? (
                    <ReactNativeNumberFormat value={item.Balance} />
                  ) : (
                    <Text>
                      (<ReactNativeNumberFormat value={item.Balance} />)
                    </Text>
                  )}
                </Text>
              </View>
            );
          })}
          <View style={styles.viewSerachBar}>
            <SearchBar
              style={styles.serachBarStyle}
              fontColor="lightgray"
              fontSize={hp('2%')}
              iconColor="#c6c6c6"
              shadowColor="#282828"
              cancelIconColor="#c6c6c6"
              placeholder="Search"
              searchIconImageStyle={{height: hp('2%')}}
              onChangeText={(text) => this.searchUpdated(text)}
              onClearPress={() => this.filterList()}
            />
          </View>
        </View>

        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.innerContainer}>
          {this.state.transactionDetail !== {} ? (
            <CommunityTransactionModal
              showModal={this.state.showModal}
              onClose={() => this.hideTransactionModal()}
              transaction={this.state.transactionDetail}
              navigation={this.props.navigation}
            />
          ) : null}
          <View style={payStyles.transView}>
            <Text style={payStyles.transText}>Transaction Detail</Text>
          </View>
          {accountsListArr?.length !== 0 ? (
            <FlatList
              data={accountsListArr}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View style={styles.listItemContainer}>
                  <Card>
                    <View style={styles.viewAccountType}>
                      <Text style={styles.textAccountType}>
                        Transaction Date
                      </Text>
                      <Text style={styles.textAccountType}>
                        {moment(item.TransactionDate).format('MM/DD/YYYY')}
                      </Text>
                    </View>
                    <View style={styles.viewAccountType}>
                      <Text style={styles.textAccountType}>
                        Transaction Amount
                      </Text>
                      {item.TransactionAmount >= 0 ? (
                        <Text style={styles.textAccountType}>
                          <ReactNativeNumberFormat
                            value={item.TransactionAmount}
                          />
                        </Text>
                      ) : (
                        <Text style={styles.textAccountType}>
                          (
                          <ReactNativeNumberFormat
                            value={item.TransactionAmount}
                          />
                          )
                        </Text>
                      )}
                    </View>
                    <View style={styles.viewAccountType}>
                      <Text style={styles.textAccountType}>
                        Transaction Type
                      </Text>
                      <Text style={styles.textAccountType}>
                        {item.TransactionType}
                      </Text>
                    </View>
                    {item.Service !== null ? (
                      <View style={styles.viewAccountType}>
                        <Text style={styles.textAccountType}>Service</Text>
                        <Text style={styles.textAccountType}>
                          {item.Service}
                        </Text>
                      </View>
                    ) : null}
                    <View style={styles.viewAccountType}>
                      <Text style={styles.textAccountType}>
                        Current Balance
                      </Text>
                      <Text style={styles.textAccountType}>
                        {' '}
                        {item.CurrentBalance >= 0 ? (
                          <ReactNativeNumberFormat
                            value={item.CurrentBalance}
                          />
                        ) : (
                          <Text>
                            (
                            <ReactNativeNumberFormat
                              value={item.CurrentBalance}
                            />
                            )
                          </Text>
                        )}
                      </Text>
                    </View>
                    <View style={styles.viewAccountType}>
                      <Text style={styles.textAccountType}>Details</Text>

                      <TouchableOpacity
                        onPress={() => this.TransactionDetails(item, index)}
                        style={styles.textAccountType}>
                        <Image
                          style={payStyles.infoImage}
                          source={require('../../assets/images/information.png')}
                        />
                      </TouchableOpacity>
                    </View>
                  </Card>
                </View>
              )}
              onEndReached={enableOnreach ? this.onScrollHandler : null}
              ListFooterComponent={this._renderFooter}
              onEndReachedThreshold={0.5}
              refreshControl={
                <RefreshControl
                  refreshing={this.state.isRefreshing}
                  onRefresh={this.onRefresh}
                />
              }></FlatList>
          ) : (
            <View style={payStyles.displayText}>
              <Text>There are no financial transactions to display</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}
export default Payments;
const payStyles = StyleSheet.create({
  descView: {
    paddingLeft: '6%',
    height: hp('8%'),
    paddingTop: '2%',
    justifyContent: 'center',
  },
  transView: {
    height: '9%',
    justifyContent: 'center',
    paddingLeft: '4%',
    backgroundColor: '#fff',
  },
  transText: {
    fontSize: hp('2.5%'),
    color: '#212121',
  },
  infoImage: {
    height: hp('2.3%'),
    width: wp('4.5%'),
    resizeMode: 'contain',
  },
  displayText: {
    marginTop: '3%',
    height: hp('68%'),
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: '50%',
  },
});
