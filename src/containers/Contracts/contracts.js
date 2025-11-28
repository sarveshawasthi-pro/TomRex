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
  BackHandler,
  Platform,
} from 'react-native';
import {createFilter} from 'react-native-search-filter';
import SearchBar from 'react-native-dynamic-search-bar';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import {styles} from '../../assets/global-css/financial';
import {apiService} from '../../services/api.service';
import {AppStorage} from '../../services/async-storage';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {ReactNativeNumberFormat} from '../../shared/components/functional/currency-formatter';
import ApiLoader from '../../shared/components/ui/api-loader';
import {Card} from 'react-native-elements';
import Header from '../../shared/components/ui/header';
const KEYS_TO_FILTERS = ['TreatmentPlanName', 'TreatmentPlanDate'];
class Contracts extends React.Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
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
     contractListArr: [],
     contractList:[]
    };
  }

  // UNSAFE_componentWillMount = () => {
  //   // BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
  // };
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
  InitialCall = async () => {
    let response = await AppStorage.getToken();
    let clientId = response.data.ClientId;
    this.setState({ClientId: clientId});
    this.GetOpenAccount();
  };
  componentDidMount = async () => {
    this.focusListener = this.props.navigation.addListener('focus', 
    async() => {
      let touchableInactive = false;
      if (!touchableInactive) {
        this.touchableInactive = true;
        if (this.focusBackHandler) {
          this.focusBackHandler.remove();
        }
        this.focusBackHandler = BackHandler.addEventListener(
          'hardwareBackPress',
          this.handleBackButtonClick.bind(this),
        ); // do stuff
      }
      (this.state.emptyField = ''), (this.state.paginationEnabled = true);
      // this.InitialCall();

      this.getContracts()
    });
  };
  // componentWillUnmount() {
  //   BackHandler.removeEventListener(
  //     'hardwareBackPress',
  //     this.handleBackButtonClick,
  //   );
  //   this.focusListener();
  // }
  GetOpenAccount = () => {
    this.toggleLoader(true);
    this.state.page = 1;
    this.state.openAccountsArr = [];
    let data = {ClientId: this.state.ClientId, Closed: false};
    apiService.post('GETCLIENTRESIDENTFINANCIALACCOUNTS', data).then(
      (response) => {
        if (response.status == 200) {
          this.toggleLoader(false);
          this.setState({
            openAccountsList: response.data.ClientResidentFinancialAccounts,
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
  filterList = () => {
    if (this.state.contractListArr !== null) {
      this.setState({
        search: '',
        contractList: this.state.contractListArr,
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
    if (this.state.contractListArr !== null) {
      this.setState({
        contractList: this.state.contractListArr.filter(
          createFilter(term, KEYS_TO_FILTERS),
        ),
      });
    }
  }
  onScrollHandler = () => {
    this.paginate(
      this.state.contractListArr,
      this.state.page,
      this.state.limit,
    );
  };
  getContracts = async () => {
    // this.setState({
    //   contractListArr:[],
    //   contractList:[]
    // })
    this.state.page = 1
    this.state.contractList = []
    this.toggleLoader(true);
    let response = await AppStorage.getToken();
    let clientId = response.data.ClientId;
    console.log('Client Id in contract screen', clientId);
    const data = {
      ClientId: clientId,
    };
    apiService.post('GETCONTRACTS', data).then(
      (response) => {
        console.log('contract API response', response.data);
        if (response.data.Success) {
          this.toggleLoader(false);
          this.setState({
            contractListArr: response.data.ClientContracts,
          });
          if(this.state.contractListArr!==null){
            this.paginate(
              this.state.contractListArr,
              this.state.page,
              this.state.limit,
            );
          }
        }
      },
      (error) => {
        if (error) {
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => navigation.navigate('Login'),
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

  paginate = (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size,
    );
    if (loadMoreData.length !== 0) {
      this.state.contractList.push(...loadMoreData);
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
    if (this.state.contractList?.length !== 0) {
      this.componentDidMount();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };
  render() {
    const {isLoading, contractListArr, paginationEnabled,contractList} = this.state;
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
          <View style={styles.accountsView}>
            <Text style={styles.accountsText}>Contract</Text>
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
              onChangeText={(text) => this.searchUpdated(text)}
              onClearPress={() => this.filterList()}
              value={
                this.state.emptyField !== '' ? this.state.emptyField : null
              }
            />
          </View>
        </View>
        <View style={styles.innerContainer}>
          <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
          {contractList?.length != 0 ? (
            <View>
              <FlatList
                data={contractList}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) => (
                  <TouchableOpacity
                    onPress={()=>this.props.navigation.navigate("ContractDetail",{contractDetails:item})
                    }>
                    <View style={styles.listItemContainer}>
                      <Card>
                        <View style={styles.viewAccountType}>
                          <Text style={styles.textAccountType}>
                          Contract Name
                          </Text>
                          <Text style={styles.textAccountType}>
                            {item.TreatmentPlanName}
                          </Text>
                        </View>
                        <View style={styles.viewAccountType}>
                          <Text style={styles.textAccountType}>
                          Contract Date
                          </Text>
                          <Text style={styles.textAccountType}>
                          {moment(item.TreatmentPlanDate).format('MM/DD/YYYY')}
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
                There are no contracts to display
              </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}
export default Contracts;
