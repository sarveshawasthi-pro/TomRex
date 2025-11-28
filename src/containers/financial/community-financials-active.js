import React from 'react';
import {
  View,
  SafeAreaView,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
  Platform,
  Image,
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
import {AppStorage} from '../../services/async-storage';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {ReactNativeNumberFormat} from '../../shared/components/functional/currency-formatter';
import ApiLoader from '../../shared/components/ui/api-loader';
import {Card} from 'react-native-elements';

const KEYS_TO_FILTERS = ['Description', 'Balance'];
class CommunityActiveAccounts extends React.Component {
  constructor() {
    super();
    this.state = {
      search: '',
      ClientId: '',
      openAccountsList: [],
      isLoading: false,
      openAccountsArr: [],
      page: 1,
      limit: 4,
      loadMore: false,
      isRefreshing: false,
      paginationEnabled: true,
      emptyField: '',
    };
  }

  toggleLoader = loading => {
    this.setState({isLoading: loading});
  };
  InitialCall = async () => {
    let response = await AppStorage.getToken();
    let clientId = response.data.ClientId;
    this.setState({ClientId: clientId});
    this.GetOpenAccount();
  };
  componentDidMount = async () => {
    this.focusListener = this.props.navigation.addListener('focus', () => {
      (this.state.emptyField = ''), (this.state.paginationEnabled = true);
      this.InitialCall();
    });
  };
  componentWillUnmount() {
    this.focusListener();
  }
  GetOpenAccount = () => {
    this.toggleLoader(true);
    this.state.page = 1;
    this.state.openAccountsArr = [];
    let data = {ClientId: this.state.ClientId, AllAccounts: 0};
    apiService.post('COMMUNITYACCOUNTSUMMARY', data).then(
      response => {
        if (response.status == 200) {
          this.toggleLoader(false);
          this.setState({
            openAccountsList: response.data.CommunityAccountSummaries,
          });
          if (this.state.openAccountsList !== null) {
            this.paginate(
              this.state.openAccountsList,
              this.state.page,
              this.state.limit,
            );
          }
        }
      },
      error => {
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
  filterList = () => {
    if (this.state.openAccountsList !== null) {
      this.setState({
        search: '',
        openAccountsArr: this.state.openAccountsList,
      });
    }
  };

  searchUpdated(term) {
    this.setState({emptyField: term});
    if (term == '') {
      this.setState({paginationEnabled: true});
    } else {
      this.setState({paginationEnabled: false});
    }
    if (this.state.openAccountsList !== null) {
      this.setState({
        openAccountsArr: this.state.openAccountsList.filter(
          createFilter(term, KEYS_TO_FILTERS),
        ),
      });
    }
  }
  onScrollHandler = () => {
    this.paginate(
      this.state.openAccountsList,
      this.state.page,
      this.state.limit,
    );
  };

  paginate = (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size,
    );
    if (loadMoreData.length !== 0) {
      this.state.openAccountsArr.push(...loadMoreData);
      this.setState({page: this.state.page + 1, loadMore: false});
    } else {
      this.setState({loadMore: false});
    }
  };
  _renderFooter = () => {
    if (!this.state.loadMore) return null;
    return (
      <View style={{width: '100%', height: '100%'}}>
        <ActivityIndicator animating size="large" color="#0288d5" />
      </View>
    );
  };

  onRefresh = () => {
    this.setState({isRefreshing: true});
    if (this.state.openAccountsArr?.length !== 0) {
      // this.componentDidMount();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };
  render() {
    const {isLoading, openAccountsArr, paginationEnabled} = this.state;

    return (
      <SafeAreaView style={styles.mainContainer}>
        <View elevation={1} style={styles.innerMainView}>
          <View style={styles.accountsView}>
            <Text style={styles.accountsText}>Accounts </Text>
          </View>
          <View style={styles.viewSerachBar}>
            <SearchBar
              style={styles.serachBarStyle}
              fontColor="lightgray"
              fontSize={hp('2%')}
              iconColor="#c6c6c6"
              cancelIconColor="#c6c6c6"
              placeholder="Search "
              searchIconImageStyle={{height: hp('2%')}}
              onChangeText={text => this.searchUpdated(text)}
              onClearPress={() => this.filterList()}
              value={
                this.state.emptyField !== '' ? this.state.emptyField : null
              }
            />
          </View>
        </View>
        <View style={styles.innerContainer}>
          <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
          {openAccountsArr?.length != 0 ? (
            <View>
              <FlatList
                data={this.state.openAccountsArr}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                  <TouchableOpacity
                    onPress={() =>
                      this.props.navigation.navigate(
                        'CommunityFinancialDetail',
                        {FinancialAccountDetails: item},
                      )
                    }>
                    <View style={styles.listItemContainer}>
                      <Card>
                        <View style={styles.viewAccountType}>
                          <Text style={styles.textAccountType}>
                            Account Type
                          </Text>
                          <Text style={styles.textAccountType}>
                            {item.Description}
                          </Text>
                        </View>
                        <View style={styles.viewAccountType}>
                          <Text style={styles.textAccountType}>
                            Current Balance
                          </Text>
                          <Text style={styles.textAccountType}>
                            {' '}
                            {item.Balance >= 0 ? (
                              <ReactNativeNumberFormat value={item.Balance} />
                            ) : (
                              <Text>
                                (
                                <ReactNativeNumberFormat value={item.Balance} />
                                )
                              </Text>
                            )}
                          </Text>
                        </View>
                      </Card>
                    </View>
                  </TouchableOpacity>
                )}
                onEndReached={paginationEnabled ? this.onScrollHandler : null}
                ListFooterComponent={this._renderFooter}
                onEndReachedThreshold={0.5}
                refreshControl={
                  <RefreshControl
                    refreshing={this.state.isRefreshing}
                    onRefresh={this.onRefresh}
                  />
                }></FlatList>
            </View>
          ) : (
            <View style={styles.emptyDataView}>
              <Text style={styles.listItemText}>
                There are no financial accounts to display
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={communityStyles.buttonView}
          onPress={() => this.props.navigation.navigate('MakePayment')}>
          <Image
            style={communityStyles.dollarIcon}
            source={require('../../assets/images/dollarIcon.png')}
          />
        </TouchableOpacity>
      </SafeAreaView>
    );
  }
}
export default CommunityActiveAccounts;
const communityStyles = StyleSheet.create({
  buttonView: {
    width: 50,
    height: 50,
    backgroundColor: '#2196F3',
    borderRadius: 50,
    position: 'absolute',
    bottom: '5%',
    right: '5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dollarIcon: {
    height: hp('3%'),
    width: wp('5%'),
    resizeMode: 'contain',
  },
});
