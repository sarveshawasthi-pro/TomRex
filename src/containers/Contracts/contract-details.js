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
  UIManager,
  LayoutAnimation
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
import TransactionModal from '../../shared/components/ui/modal/transaction-modal';
import ApiLoader from '../../shared/components/ui/api-loader';
import moment from 'moment';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {ReactNativeNumberFormat} from '../../shared/components/functional/currency-formatter';
import {Card} from 'react-native-elements';
import Expandable_ListView from './expandableList';
const colors = ['#F7F7F7', '#FFFFFF'];
const KEYS_TO_FILTERS = [
  'RiskFactor',
  'Goal',
];
class ContractDetails extends React.Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        if (Platform.OS === 'android') {
 
      UIManager.setLayoutAnimationEnabledExperimental(true)
 
    }
    this.state = {
      search: '',
      accountDetails: [],
      ContractGoalList: [],
      accountsListArr: [],
      showModal: false,
      transactionDetail: {},
      page: 1,
      limit: 4,
      loadMore: false,
      isRefreshing: false,
      paginationEnabled: true,
      AccordionData:[],
      sub_Category:[],
      showSearch:true,
    };
  }

  UNSAFE_componentWillMount() {

    // BackHandler.addEventListener(
    //   'hardwareBackPress',
    //   this.handleBackButtonClick,
    // );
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

    update_Layout = (index) => {
 
    // LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
 
    const array = [...this.state.AccordionData];
 
    array[index]['expanded'] = !array[index]['expanded'];
 
    this.setState(() => {
      return {
        AccordionData: array
      }
    });
    if(array[index].expanded){
      this.hideSearchBar();
    }
    else{
      this.setState({
        showSearch:true
      })
    }

  }
  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };

  componentDidMount = async () => {
 this.contractDetail();

    this.focusListener = this.props.navigation.addListener('focus', () => {
      // this.state.emptyField = "",
      this.state.paginationEnabled = true;
      // this.InitialCall();
    });
  };

  contractDetail = () => {
    this.toggleLoader(true);
    this.state.page = 1;
    this.state.contractListArr = [];
    this.state.contractDetails = [];
    let  contractDetails =
      this.props.route.params.contractDetails;
    let ClientTreatmentPlanId =
    contractDetails.ClientTreatmentPlanId;
    this.state.contractDetails.push(contractDetails);
    let data = {ClientTreatmentPlanId: ClientTreatmentPlanId};
    apiService.post('GETCONTRACTDETAILS', data).then(
      (response) => {
        console.log('contract  detail goal', response.data);
        if (response.status == 200) {
          this.toggleLoader(false);
   
          // this.state.accountsList.sort((a, b) => {
          //     if (a.TransactionType > b.TransactionType) {
          //         return 1;
          //     }
          //     if (a.TransactionType < b.TransactionType) {
          //         return -1;
          //     }
          //     return 0;
          // });
          // this.setState({
          //   ContractGoalList: response.data.ClientContractGoals,
          // });
          // if (this.state.ContractGoalList !== null) {
          //   this.paginate(
          //     this.state.ContractGoalList,
          //     this.state.page,
          //     this.state.limit,
          //   );
          // }
         // contractdetailList.ClientTreatmentPlanGoalId
          let contaractlist=[];
          if( response.data.ClientContractGoals?.length>0){
            response.data.ClientContractGoals.map((item,index)=>{
               var newobj=Object.assign({},item,{expanded: false,})
               contaractlist.push(newobj)
            })
            console.log("new contractlist with expanded",contaractlist)
            this.setState({
               AccordionData: [...contaractlist] ,
               ContractGoalList:[...contaractlist]
            })
            // this.getContractGoalActions()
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
    if (this.state.ContractGoalList !== null) {
      this.setState({
        search: '',
        AccordionData: this.state.ContractGoalList,
      });
    }
  };

  TransactionDetails = (item, index) => {
    this.setState({
      showModal: true,
      transactionDetail: item,
      listIndex: index,
    });
  };

  searchUpdated(term) {
    if (this.state.ContractGoalList !== null) {
      this.setState({
        AccordionData: this.state.ContractGoalList.filter(
          createFilter(term, KEYS_TO_FILTERS),
        ),
      });
    }
    if (term == '') {
      this.setState({paginationEnabled: true});
    } else {
      this.setState({
        paginationEnabled: false,
      });
    }
  }

  hideTransactionModal = () => {
    this.setState({showModal: false});
  };

  onScrollHandler = () => {
    this.paginate(this.state.ContractGoalList, this.state.page, this.state.limit);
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

  getContractGoalActions = (goalId) => {
    const data = {
      ClientTreatmentPlanGoalId: goalId,
    };
    apiService.post('GETCONTRACTGOALACTIONS', data).then(
      (response) => {
        console.log('contract  goal actions', response.data);
        if (response.status == 200) {
          this.setState({
            sub_Category: response.data.ClientContractGoalActions,
          });
          // this.toggleLoader(false);

          // let contaractlist=[];
          // if( response.data.ClientContractGoals?.length>0){
          //   response.data.ClientContractGoals.map((item,index)=>{
          //      var newobj=Object.assign({},item,{expanded: false,})
          //      contaractlist.push(newobj)
          //   })
          //   console.log("new contractlist with expanded",contaractlist)
          //   this.setState({
          //      AccordionData: [...contaractlist]
          //   })
          // }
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
  onRefresh = () => {
    this.setState({isRefreshing: true});
    if (this.state.accountsListArr?.length !== 0) {
      this.componentDidMount();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };

  hideSearchBar=()=>{
    this.setState({
      showSearch:false
    })
  }

  render() {
    const {isLoading,paginationEnabled,showSearch,transactionDetail, accountDetails, accountsListArr,ContractGoalList,AccordionData} =
      this.state;
      console.log("Accordin****",AccordionData)
    const TextBold = (props) => (
      <Text style={{fontWeight: 'bold'}}>{props.text}</Text>
    );
    console.log('account list array', accountsListArr);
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
          {/* {this.state.accountDetails.map((item, index) => {
            return (
              <View
                key={index}
                style={{
                  paddingLeft: '6%',
                  height: hp('8%'),
                  paddingTop: '2%',
                  justifyContent: 'center',
                }}>
                <Text style={{fontSize: hp('2.1%')}}>
                  <TextBold text={'Accounts'} /> : {item.AccountDescription}{' '}
                </Text>
                <Text style={{fontSize: hp('2.1%')}}>
                  <TextBold text={'Current Balance'} />{' '}
                  {item.CurrentBalance >= 0 ? (
                    <ReactNativeNumberFormat value={item.CurrentBalance} />
                  ) : (
                    <Text>
                      (
                      <ReactNativeNumberFormat value={item.CurrentBalance} />)
                    </Text>
                  )}
                </Text>
              </View>
            );
          })} */}
          {showSearch ?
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
 :null
          }
       
        </View>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.innerContainer}>
          <View
            style={{
              height: '9%',
              justifyContent: 'center',
              paddingLeft: '4%',
              backgroundColor: '#fff',
            }}>
            <Text
              style={{
                fontSize: hp('2.5%'),
                color: '#212121',
              }}>
              Contract Detail
            </Text>
            {/* <View style={{backgroundColor:"#4f656c",width: wp('90%'),flexDirection:'row',height:hp('4%')}}>
                <View style={{width:wp('45%'),alignItems:'center'}}>
                <Text style={{color:'#FFFFFF',}}>Risk Factor</Text>
                </View>
                
                  <View style={{width:wp('45%'),alignItems:'center'}}>
                <Text style={{color:'#FFFFFF',}}>Goal</Text>
                </View>
                </View> */}
          </View>
          {AccordionData?.length !== 0 ? (
                <ScrollView contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 5 }}>
          {
            AccordionData.map((item, key) =>
              (
                <Expandable_ListView key={item.category_Name} onClickFunction={this.update_Layout.bind(this, key)} item={item} />
              ))
          }
        </ScrollView>
          ) : (
            <View
              style={{
                marginTop: '3%',
                height: hp('68%'),
                justifyContent: 'flex-start',
                alignItems: 'center',
                paddingTop: '50%',
              }}>
              <Text>There are no goals to display</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}
export default ContractDetails;
