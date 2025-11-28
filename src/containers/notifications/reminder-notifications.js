import React, {Component} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  BackHandler,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import {AppStorage} from '../../services/async-storage';
import {apiService} from '../../services/api.service';
import ApiLoader from '../../shared/components/ui/api-loader';
import Header from '../../shared/components/ui/header';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
// import PushNotificationIOS from '@react-native-community/push-notification-ios';
import TransactionModal from '../../shared/components/ui/modal/transaction-modal';
import AgendaDetailModal from '../../shared/components/ui/modal/agenda-modal';
import ReminderModal from '../../shared/components/ui/modal/reminder-modal';
import CommunityTransactionModal from '../../shared/components/ui/modal/community-transaction-modal';
import moment from 'moment';
import {ASSESSMENT_ALERT} from '../../utils/CommonVariables/Variables';
// const [permissions, setPermissions] = useState({});

/**
 * By calling this function, notification with category `userAction` will have action buttons
 */
// const setNotificationCategories = () => {
//   PushNotificationIOS.setNotificationCategories([
//     {
//       id: 'userAction',
//       actions: [
//         {id: 'open', title: 'Open', options: {foreground: true}},
//         {
//           id: 'ignore',
//           title: 'Desruptive',
//           options: {foreground: true, destructive: true},
//         },
//         {
//           id: 'text',
//           title: 'Text Input',
//           options: {foreground: true},
//           textInput: {buttonTitle: 'Send'},
//         },
//       ],
//     },
//   ]);
// };

const onRemoteNotification = (notification) => {
  const actionIdentifier = notification.getActionIdentifier();

  if (actionIdentifier === 'open') {
    // Perform action based on open action
  }

  if (actionIdentifier === 'text') {
    // Text that of user input.
    const userText = notification.getUserText();
    // Perform action based on textinput action
  }
};

export default class ReminderNotifications extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      ClientId: '',
      notifications: [],
      modelDetail: {},
      showModal: false,
      modalName: '',
      messageNotificationCount: [],
      isLoading: false,
      IsStaffLogin: '',
      isRefreshing: false,
      removeNotification: false,
    };
  }

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };

  UNSAFE_componentWillMount() {
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackButtonClick,
    );
  }

  componentWillUnmount() {
    this.backHandler?.remove();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }

  componentDidMount = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({
      ClientId: respo_storage.data.ClientId,
      IsStaffLogin: respo_storage.data.IsStaffLogin,
    });

    this.getNotifications();
  };

  getNotifications = () => {
    // this.toggleLoader(true);
    apiService
      .post('GETNOTIFICATIONS', {
        ClientId: this.state.ClientId,
        IncludeAck: 0,
        Offset: '',
      })
      .then(
        (response) => {
          if (response.status == 200) {
            this.setState({
              notifications: response.data.Notifications,
              messageNotificationCount: response.data.MessageNotificationCount,
            });
            this.toggleLoader(false);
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

  getSurvey = (notificationObject) => {
    let ids = [notificationObject.Id];
    this.updateNotificationRequest(ids);
    this.props.navigation.navigate('Survey');
  };

  notificationClicked = (notificationObject) => {
    console.log('notificationObject', notificationObject);

    if (notificationObject.Type === 'Agenda') {
      this.getAgenda(notificationObject);
    } else if (notificationObject.Type === 'Client Survey') {
      this.getSurvey(notificationObject);
    } else if (notificationObject.Type === 'Task') {
      this.getReminder(notificationObject);
    } else if (notificationObject.Type === 'Client Assessment') {
      console.log('Notification object', notificationObject);
      let ids = [notificationObject.Id];
      ASSESSMENT_ALERT();
      this.updateNotificationRequest(ids);
    } else if (
      notificationObject.Type === 'Residential Financial Transaction'
    ) {
      this.getTransactionDetail(notificationObject);
    } else if (notificationObject.Type === 'Community Financials Transaction') {
      this.getCommunityTransactionDetail(notificationObject);
    } else if (notificationObject.Type === 'Resource') {
      this.props.navigation.navigate('resourcelibrary');
    } else if (notificationObject.Type === 'Sanctions') {
      // this.updateNotificationRequest([notificationObject?.Id]);
      // this.props.navigation.navigate('Sanction');
    } else if (notificationObject.Type === 'Meetings') {
      Alert.alert(
        'New Meeting',
        `You have new meeting ${notificationObject?.NotificationText}  `,
      );
    } else if (notificationObject.Type === 'PositiveIncident') {
      this.props.navigation.navigate('PositiveIncidents');
    }
  };

  updateNotificationRequest = (ids) => {
    let data = {ids};
    if (this.state.IsStaffLogin) {
      data.ModifyBy = this.state.StaffUserName;
    }
    console.log('data updateNotificationRequest --> ', JSON.stringify(data));
    apiService.post('UPDATEACKNOWLEDGES', data).then(
      (response) => {
        if (response.status == 200) {
          console.log('response in uopdate ', JSON.stringify(response));
          this.componentDidMount();
          this.setState({
            removeNotification: false,
          });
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
  updateAllNotification = () => {
    let ids = [];
    const {notifications} = this.state;
    if (notifications && notifications.length > 0) {
      notifications.map((item, key) => ids.push(item.Id));
      this.updateNotificationRequest(ids);
    }
    this.componentDidMount();
  };
  getAgenda = (notificationObject) => {
    let data = {
      LeaveId: notificationObject.KeyId,
      AgendaSource: notificationObject.AgendaSource,
    };
    apiService.post('GETCLIENTLEAVEWITHSCHEDULES', data).then(
      (response) => {
        if (response.status == 200) {
          // setTimeout(() => {
          this.setState({
            modelDetail: response.data,
            showModal: true,
            modalName: 'Agenda',
            // removeNotification:true
          });
          // }, 500);

          let ids = [notificationObject.Id];
          this.updateNotificationRequest(ids);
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

  getReminder = (notificationObject) => {
    //     const { auth } = this.props;
    apiService
      .post('GETCLIENTTASKS', {
        ClientId: this.state.ClientId,
        Id: notificationObject.KeyId,
      })
      .then(
        (response) => {
          if (response.status == 200) {
            // setTimeout(() => {
            this.setState({
              modelDetail: response.data.ClientTasks[0],
              showModal: true,
              modalName: 'Reminder',
            });
            // }, 500);

            let ids = [notificationObject.Id];
            this.updateNotificationRequest(ids);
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
  getCommunityTransactionDetail = async (notificationObject) => {
    let loginResponse = await AppStorage.getToken();
    // console.log("Comunity financial API called",id);

    if (loginResponse.data.FinancialsType === 'C') {
      apiService
        .post('COMMUNITYACCOUNTDETAIL', {
          ClientProgramEnrollmentId: -1,
          ClientId: -1,
          ClientCommunityFinancialsId: notificationObject.KeyId,
        })
        .then(
          (response) => {
            console.log('notification response', response.data);
            if (response.status == 200) {
              this.setState({
                transactionDetail:
                  response.data.ClientCommunityFinancialDetails[0],
                showModal: true,
                modalName: 'CommunityFinancial',
              });

              let ids = [notificationObject.Id];
              this.updateNotificationRequest(ids);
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
    } else {
      console.log('community Financial not enabled for this user');
    }
  };

  getTransactionDetail = async (notificationObject) => {
    let loginResponse = await AppStorage.getToken();
    if (loginResponse.data.FinancialsType === 'R') {
      apiService
        .post('GETCLIENTRESIDENTFINANCIALACCOUNTDETAILS', {
          Id: notificationObject.KeyId,
          ClientResidentFinancialAccountId: -1,
        })
        .then(
          (response) => {
            if (response.status == 200) {
              // setTimeout(() => {
              this.setState({
                transactionDetail:
                  response.data.ClientResidentFinancialAccountDetails[0],
                showModal: true,
                modalName: 'Financial',
              });
              // }, 500);
              let ids = [notificationObject.Id];
              this.updateNotificationRequest(ids);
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
    } else {
      console.log('residential not enabled');
    }
  };
  closeAgendaDetailModal = () => {
    this.setState({showModal: false, modelDetail: ''});
  };
  closeTransactionModal = () => {
    this.setState({showModal: false, modelDetail: ''});
  };
  closeReminderModal = () => {
    this.setState({showModal: false, modelDetail: ''});
  };

  onRefresh = () => {
    this.setState({isRefreshing: true});
    if (this.state.notifications?.length) {
      this.componentDidMount();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };
  render() {
    const {isLoading, modalName, showModal} = this.state;
    return (
      <SafeAreaView style={{flex: 1, backgroundColor: '#E0E0E0'}}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View
          style={{
            height: '8%',
            width: '100%',
            backgroundColor: '#2196F3',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Header
            drawerIcon={true}
            messageIcon={false}
            bellIcon={false}
            navigation={this.props.navigation}
          />
        </View>
        <View style={{height: '92%', width: '100%'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              height: '9%',
              backgroundColor: '#F7F7F7',
            }}>
            <View style={{alignItems: 'flex-start', justifyContent: 'center'}}>
              <Text style={{fontSize: hp('2.3%'), paddingLeft: '5%'}}>
                New Activities
              </Text>
            </View>
            <TouchableOpacity
              style={{alignItems: 'flex-start', justifyContent: 'center'}}
              onPress={this.updateAllNotification}>
              <Image
                style={{
                  height: hp('12%'),
                  width: wp('7%'),
                  resizeMode: 'contain',
                  marginRight: wp('3%'),
                }}
                source={require('../../assets/images/notification-read.png')}
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              height: '91%',
              width: '100%',
              backgroundColor: 'transparent',
            }}>
            <FlatList
              data={this.state.notifications}
              contentContainerStyle={{flexGrow: 1}}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={{
                      backgroundColor: index % 2 === 0 ? '#F3F3F3' : '#FFFFFF',
                      width: 'auto',
                      justifyContent: 'center',
                      paddingHorizontal: '3%',
                      paddingVertical: '2%',
                      borderTopWidth: 0.3,
                      borderTopColor: 'lightgrey',
                    }}
                    onPress={() => this.notificationClicked(item)}>
                    <Text>
                      {item?.Type === 'Meetings'
                        ? 'You have a new meeting'
                        : item.NotificationText}
                    </Text>
                    <View
                      style={{
                        backgroundColor: 'transparent',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Image
                        source={require('../../assets/images/timer.png')}
                        style={{
                          height: hp('4%'),
                          width: wp('3.5%'),
                          resizeMode: 'contain',
                        }}
                      />
                      <Text style={{marginLeft: '1.5%'}}>
                        {item.FormattedActivityDate}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              }}
              refreshControl={
                <RefreshControl
                  refreshing={this.state.isRefreshing}
                  onRefresh={this.onRefresh}
                />
              }></FlatList>
            {modalName === 'Reminder' && (
              <ReminderModal
                onClose={() => this.closeReminderModal()}
                reminder={this.state.modelDetail}
                showModal={this.state.showModal}
                navigation={this.props.navigation}
              />
            )}
            {modalName === 'Financial' && (
              <TransactionModal
                showModal={this.state.showModal}
                onClose={() => this.closeTransactionModal()}
                transaction={this.state.transactionDetail}
              />
            )}
            {modalName === 'Agenda' && (
              <AgendaDetailModal
                onClose={() => this.closeAgendaDetailModal()}
                agenda={this.state.modelDetail}
                showModal={this.state.showModal}
                navigation={this.props.navigation}
              />
            )}
            {modalName === 'CommunityFinancial' && showModal && (
              <CommunityTransactionModal
                showModal={this.state.showModal}
                onClose={() => this.closeTransactionModal()}
                transaction={this.state.transactionDetail}
                navigation={this.props.navigation}
              />
            )}
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
