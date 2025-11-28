import React, { Component, useEffect } from 'react';
import {
  SafeAreaView,
  Image,
  Alert,
  Platform,
  TouchableOpacity,
  View,
  Text,
  Linking,
} from 'react-native';
import { AppStorage, key } from '../../services/async-storage';
import {
  PERMISSIONS,
  checkNotifications,
  request,
} from 'react-native-permissions';
import Modal from 'react-native-modal';
import DeviceInfo from 'react-native-device-info';
// import PushNotification from 'react-native-push-notification';
import { apiService } from '../../services/api.service';
import AgendaDetailModal from '../../shared/components/ui/modal/agenda-modal';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ApiLoader from '../../shared/components/ui/api-loader';
// import NotifService from '../GPS/NotifService';
import BackgroundGeolocation from 'react-native-background-geolocation';
import VersionCheck from 'react-native-version-check';
import messaging from '@react-native-firebase/messaging';
import {
  APP_STORE_LINK,
  PLAY_STORE_LINK,
  SourceList,
} from '../../utils/CommonVariables/Variables';
let UPDATE = 'Update';
let UPDATE_DESCRIPTION =
  'New version of this app is available, Please click on update';
import { checkNotificationPermission } from '../../services/notification-service';
import { EE } from '../../../EmitterHelper';
// import EventEmitter from 'eventemitter3';
let msgListner = null;
// var eventEmitter = EE();
export default class SplashScreen extends Component {
  subscriptions = [];
  constructor() {
    super();
    this.state = {
      notificationData: [],
      notificationModal: false,
      modelDetail: {},
      showModal: false,
      modalName: '',
      isLoading: false,
      NotificationStatus: null,
      NotificationTurnedOn: null,
      double: true,
      sourceListArry: SourceList,
    };
    // this.notif = new NotifService(
    //   // this.onRegister.bind(this),
    //   this.onNotif.bind(this),
    // );
  }

  requestNotificationPermission = async () => {
    if (Platform.OS === 'android') {
      const result = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
      console.log('resultresult', result);
      return result;
    } else {
      return;
    }
  };

  newMSg = async () => {
    const message = await messaging().getInitialNotification();
    alert(message);
    console.log('sonu msg', message);
    if (message !== null) {
      if (message?.data?.NotificationType == 'Surveys') {
        Alert?.alert(
          message?.notification?.title,
          message?.notification?.body,
          [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {
              text: 'View Details',
              onPress: () => this.props.navigation.navigate('Survey'),
            },
          ],
        );
      }
      if (message?.data?.NotificationType == 'Sanctions') {
        Alert?.alert(
          message?.notification?.title,
          message?.notification?.body,
          [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {
              text: 'View Details',
              onPress: () => this.props.navigation.navigate('Sanction'),
            },
          ],
        );
      }
      if (message?.data?.NotificationType == 'Assessments') {
        Alert?.alert(
          'New Assesment',
          'An assessment has been assigned to you. Please use the TOMREX web application to complete the assessment. See your case manager if you do not know how to do this.',
        );
      }
    }
  };

  callMessage = () => {
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('remoteMessage===>>', remoteMessage);
      if (remoteMessage?.data?.NotificationType == 'Surveys') {
        Alert.alert(
          remoteMessage?.notification?.title,
          remoteMessage?.notification?.body,
          [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {
              text: 'View Details',
              onPress: () => this.props.navigation.navigate('Survey'),
            },
          ],
        );
      }
      if (remoteMessage?.data?.NotificationType == 'Assessments') {
        Alert.alert(
          'New Assesment',
          'An assessment has been assigned to you. Please use the TOMREX web application to complete the assessment. See your case manager if you do not know how to do this.',
        );
      }
      if (remoteMessage?.data?.NotificationType == 'Meetings') {
        Alert.alert('New Meeting', 'You have a new meeting');
      }
    });
    //in case of background notifications
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Message handled in the background!', remoteMessage);

      this.handleBackgroundNotifications(remoteMessage);
    });

    //new code in case of foreground
    this.messageListener = messaging().onMessage(async remoteMessage => {
      console.log('data callMessage --> ', remoteMessage);
      // eventEmitter.emit('notification', 'Agenda');

      if (remoteMessage?.data?.NotificationType == 'Surveys') {
        Alert.alert(
          remoteMessage?.notification?.title,
          remoteMessage?.notification?.body,
          [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {
              text: 'View Details',
              onPress: () => this.props.navigation.navigate('Survey'),
            },
          ],
        );
      } else if (
        remoteMessage?.data?.NotificationType === 'ClientAnnouncement'
      ) {
        Alert.alert(
          remoteMessage?.notification?.title,
          remoteMessage?.notification?.body,
          [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {
              text: 'View Details',
              onPress: () => this.props.navigation.navigate('Announcements'),
            },
          ],
        );
      }

      // this.handleForegroundNotifications(remoteMessage);
    });
  };
  handleBackgroundNotifications = remoteMessage => {
    if (remoteMessage?.data?.hasOwnProperty('KioskLeaveId')) {
      // this.getAgenda(remoteMessage, 'foregroundFalse');
    }
  };

  componentDidMount = async () => {
    await checkNotificationPermission();

    this?.callMessage(); //new code

    let response = await getLatestVersion();
    if (response.isNeeded) {
      this.showUpdateAlert();
      return;
    }

    this.setState({ double: !this.state.double });
    // this.requestNotificationPermission();

    let self = this;

    let source = await AppStorage.getSource();
    console.log('source is here', source);

    this.state.sourceListArry.map(item => {
      if (item.value === source) {
        AppStorage.saveKey(key.API_URL, JSON.stringify(item)).then(() => {});
      }
    });

    let token = await AppStorage.getToken();
    let loggedIn = true;
    if (token == null) {
      loggedIn = false;
    }
    if (loggedIn == false) {
      setTimeout(() => {
        AppStorage.removeData(key.GET_SOURCE);
        this.props.navigation.navigate('Login', { screen: 'Splash' });
      }, 1000);
    } else {
      self.setState({ isLoading: false });
      // setTimeout(() => {
      this.props.navigation.navigate('Drawer');
      // }, 1000);
    }
  };

  showUpdateAlert = () => {
    Alert.alert(
      UPDATE,
      UPDATE_DESCRIPTION,
      [
        {
          text: UPDATE,
          onPress: () => {
            Linking.openURL(
              Platform.OS === 'ios' ? APP_STORE_LINK : PLAY_STORE_LINK,
            );
          },
        },
      ],
      {
        cancelable: false,
      },
    );
  };

  // async onNotif(notification) {
  //   if (Platform.OS === 'ios') {
  //     if (notification?.data?.NotificationType == 'Surveys') {
  //       this.setState({isLoading: false});
  //       setTimeout(() => {
  //         this.props.navigation.navigate('Survey');
  //       }, 2000);
  //     } else if (notification?.data?.NotificationType === 'Assessments') {
  //       console.log('notficatioonnnnnnnn', notification?.foreground);
  //       setTimeout(() => {
  //         if (notification?.action) {
  //           Alert.alert('New Assessment', notification.message, [
  //             {
  //               text: 'OK',
  //               onPress: () => console.log('assessment'),
  //             },
  //           ]);
  //         }
  //       }, 1000);

  //       this.setState({isLoading: false});
  //       this.props.navigation.navigate('Drawer');
  //     } else if (notification.data.hasOwnProperty('KioskLeaveId')) {
  //       this.setState({isLoading: true});
  //       // this.getAgenda(notification, 'foregroundFalse');
  //     }
  //   } else {
  //     if (notification.foreground) {
  //       console.log('foreground true', notification);
  //       if (
  //         // notification.data.hasOwnProperty('KioskClientAssessmentsAssignedId')
  //         notification?.data?.notificationType === 'Assessments'
  //       ) {
  //         Alert.alert(notification.title, notification.message, [
  //           {
  //             text: 'Ok',
  //             onPress: () => null,
  //             style: 'cancel',
  //           },
  //         ]);
  //       } else {
  //         Alert.alert(notification.title, notification.message, [
  //           {
  //             text: 'Cancel',
  //             onPress: () => null,
  //             style: 'cancel',
  //           },
  //           {
  //             text: 'View Details',
  //             onPress: () => this.handleForegroundNotification(notification),
  //           },
  //         ]);
  //       }
  //     } else if (!notification?.foreground) {
  //       this.setState({isLoading: true});
  //       // if (notification.data.hasOwnProperty('KioskClientSurveyAssignedId')) {
  //       if (notification?.data?.notificationType == 'Surveys') {
  //         this.setState({isLoading: false, showModal: false});
  //         setTimeout(() => {
  //           this.props.navigation.navigate('Survey');
  //         }, 2000);
  //       } else if (
  //         // notification.data.hasOwnProperty('KioskClientAssessmentsAssignedId')
  //         notification?.data?.notificationType == 'Assessments'
  //       ) {
  //         console.log('falsedsfasdfasdfasdfasdfdsa', notification);
  //         console.log('thisstate', self.state?.double);
  //         // alert("assessment notification")

  //         if (self.state?.double) {
  //           Alert.alert(
  //             'New Assesment',
  //             'An assessment has been assigned to you. Please use the TOMREX web application to complete the assessment. See your case manager if you do not know how to do this.',
  //             [
  //               {
  //                 text: 'OK',
  //                 onPress: () => this.setState({double: true}),
  //               },
  //             ],
  //           );
  //         }
  //         self.setState({isLoading: false, showModal: false});

  //         // self.props.navigation.navigate("Drawer")
  //       } else if (notification.data.hasOwnProperty('KioskLeaveId')) {
  //         self.getAgenda(notification, 'foregroundFalse');
  //       }
  //     }
  //     //   else{
  //     //  console.log("other")
  //     //    }
  //   }
  // }

  // async onRegister(token) {
  //   let self = this;
  //   if (token != undefined) {
  //     await AppStorage.saveKey(
  //       key.DEVICE_FCM_TOKEN_SAVE,
  //       JSON.stringify(token),
  //     ).then(() => {});
  //     try {
  //       var deviceTokenId = await AppStorage.getDeviceToken_id();
  //       const value = await AsyncStorage.getItem('USERNAME');
  //       let source = await AppStorage.getSource();
  //       if (value !== null && source !== null) {
  //         checkNotifications(['alert', 'sound']).then(({status, settings}) => {
  //           self.setState(
  //             {
  //               NotificationStatus: status,
  //             },
  //             () => {
  //               if (self.state.NotificationStatus === 'granted') {
  //                 self.setState({
  //                   NotificationTurnedOn: 'Y',
  //                 });
  //               } else if (self.state.NotificationStatus === 'blocked') {
  //                 self.setState({
  //                   NotificationTurnedOn: 'N',
  //                 });
  //               }
  //             },
  //           );
  //         });

  //         response = JSON.parse(value);
  //         UserName = response.UserName;
  //         Password = response.Password;
  //         DeviceId = deviceTokenId;
  //         (DeviceType = Platform.OS === 'ios' ? 'ios' : 'android'),
  //           console.log();
  //       } else {
  //         console.log(' user not logged in');
  //       }
  //     } catch (error) {
  //       console.log('error in splash', error);
  //     }
  //   }
  // }

  callApi = (deviceTokenId, UserName, Password) => {
    let model = DeviceInfo.getModel();
    let brand = DeviceInfo.getBrand();
    let systemVersion = DeviceInfo.getSystemVersion();
    // let uniqueId = DeviceInfo.getUniqueId();
    let data = {
      username: UserName,
      password: Password,
      DeviceId: deviceTokenId,
      DeviceType: `${
        Platform.OS
      } ${systemVersion} ${model} ${brand} version ${DeviceInfo?.getVersion()}`,
      NotificationTurnedOn: this.state.NotificationTurnedOn,
    };

    apiService.post('LOGIN', data).then(
      response => {
        if (response.data.Success) {
          AppStorage.saveKey(key.USER_TOKEN, JSON.stringify(response)).then(
            () => {},
          );
        } else {
          this.setState({ isLoading: false });
          this.onLogout();
        }
      },
      error => {
        if (error) {
          Alert.alert('Warning!', error, [
            {
              text: 'OK',
              onPress: () => 'ok pressed',
            },
          ]);
        }
      },
    );
  };

  setLocationPermissions = async value => {
    let respo_storage = await AppStorage.getToken();
    let timestamp = new Date();
    const formatedDate = moment.utc(timestamp).format('YYYY/MM/DD hh:mm:ss A');
    console.log('New timestamp parameter Splash', formatedDate);
    const data = {
      ClientId: respo_storage.data.ClientId,
      PermissionStatus: value,
      TimeStamp: formatedDate,
    };
    console.log('Location Permission Params', data);
    apiService.post('SETLOCATIONPERMISSION', data).then(
      response => {
        if (response.data.Success) {
        } else {
        }
      },
      error => {
        if (error) {
          Alert.alert('Warning!', error, [
            {
              text: 'OK',
              onPress: () => 'ok pressed',
            },
          ]);
        }
      },
    );
  };

  handleForegroundNotification = notification => {
    console.log('notificaitonswertyui', notification);

    if (notification?.data?.notificationType == 'Surveys') {
      this.props.navigation.navigate('Survey');
    } else {
      this.setState({ isLoading: true });
      // this.getAgenda(notification, 'foregroundFalse');
    }
  };

  showNotificationModal = () => {
    this.setState({
      notificationModal: true,
    });
  };

  showAgendaModal = notification => {
    if (notification?.foreground) {
      this.hideNotificationModal();
    }

    // eventEmitter.emit('notification', 'Agenda');

    // this.setState({
    //   showModal: true,
    //   modalName: 'Agenda',
    // });
  };

  onLogout = async () => {
    let deviceTokenId = await AppStorage.getDeviceToken_id();
    let loginResponse = await AppStorage.getToken();
    const ClientId = loginResponse.data.ClientId;

    const data = {
      ClientId: ClientId,
      DeviceId: deviceTokenId,
    };

    apiService.post('LOGOUT', data).then(
      async response => {
        if (response.status === 200) {
          if (response.data.Success) {
            AppStorage.removeData(key.USER_TOKEN);
            AppStorage.removeData(key.GET_AGENDA_LABEL);
            AppStorage.removeData(key.TOKEN_APPEND);
            AppStorage.removeData('USERNAME');
            AsyncStorage.removeItem('userConsented');
            this.setState({ isLoading: false });
            this.props.navigation.navigate('Drawer');
            BackgroundGeolocation.stop();

            // Record GPS tracking stop due to logout
            try {
              const timestamp = new Date();
              const formatedDate = moment
                .utc(timestamp)
                .format('YYYY/MM/DD hh:mm:ss A');
              apiService
                .post('SETLOCATIONPERMISSION', {
                  ClientId: ClientId,
                  PermissionStatus: 'N',
                  TimeStamp: formatedDate,
                  Reason: 'User logged out',
                })
                .catch(error => {
                  console.error(
                    'Error recording GPS tracking stop on logout:',
                    error,
                  );
                });
            } catch (error) {
              console.error(
                'Error recording GPS tracking stop on logout:',
                error,
              );
            }
          } else {
            alert('Logout Error', response.data.Message);
          }
        }
      },
      error => {
        if (error) {
          console.log('error occured', error);
        }
      },
    );
  };

  hideNotificationModal = () => {
    this.setState({
      notificationModal: false,
      modalName: 'Agenda',
    });
  };

  getAgenda = async (notification, getForgroundStatus) => {
    console.log(' you r her');
    let data = {
      LeaveId: notification.data.KioskLeaveId,
      AgendaSource: notification.data.AgendaSource,
    };
    await apiService.post('GETCLIENTLEAVEWITHSCHEDULES', data).then(
      response => {
        console.log('responseresponse', response);
        if (response.status == 200) {
          // setTimeout(() => {
          this.setState({ modelDetail: response?.data });
          // }, 1000);

          // setTimeout(() => {
          if (getForgroundStatus === 'foregroundFalse') {
            // eventEmitter.emit('notification', 'Agenda');

            this.setState({
              showModal: true,
              modalName: 'Agenda',
              isLoading: false,
            });
          } else {
            this.setState({
              isLoading: false,
            });
          }
          // }
          // , 1000);
        }
      },
      error => {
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

  closeAgendaDetailModal = () => {
    this.setState({ showModal: false, modelDetail: '' });
  };

  componentWillUnmount() {
    this.setState({ double: true });

    this.subscriptions.forEach(subscription => subscription.remove());
    this.messageListener && this.messageListener(); //new code
  }

  render() {
    const { modalName, notificationData, modelDetail } = this.state;
    console.log('modalName', modalName);
    console.log('modalData', modelDetail);
    return (
      <SafeAreaView
        style={{
          flex: 1,
          width: '100%',
          backgroundColor: '#F2F2F2',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ApiLoader visibility={this.state.isLoading} loadingColor={'#80CBC4'} />
        {notificationData.length !== 0 ? (
          <Modal
            isVisible={this.state.notificationModal}
            animationIn="bounceInDown"
            animationOut="bounceOutUp"
            backdropOpacity={0}
          >
            <TouchableOpacity
              style={{
                position: 'absolute',
                backgroundColor: 'white',
                minHeight: '10%',
                width: '100%',
                top: 0,
                alignSelf: 'center',
                borderRadius: 10,
                flexDirection: 'row',
              }}
              onPress={() => this.showAgendaModal(notificationData)}
            >
              <View
                style={{
                  flex: 1,
                  padding: '2%',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                }}
              >
                <Image
                  source={require('../../assets/images/ic_launcher.png')}
                  style={{
                    height: '70%',
                    width: '70%',
                    resizeMode: 'stretch',
                    backgroundColor: 'white',
                  }}
                ></Image>
              </View>

              <View
                style={{
                  flex: 5,
                  padding: '2%',
                  justifyContent: 'space-between',
                }}
              >
                <Text
                  style={{
                    fontWeight: 'bold',
                    color: '#000000',
                  }}
                >
                  {this.state.notificationData?.title}
                </Text>
                <Text
                  style={{
                    color: '#000000',
                  }}
                >
                  {this.state.notificationData?.message}
                </Text>
              </View>
            </TouchableOpacity>
          </Modal>
        ) : null}
        <View
          style={{
            height: '100%',
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
          }}
        >
          <Image
            source={require('../../assets/images/logo-tomrex.png')}
            style={{
              height: '14%',
              width: '79%',
              resizeMode: 'contain',
              backgroundColor: 'transparent',
              marginBottom: hp('2%'),
              marginLeft: '2%',
            }}
          />
        </View>
      </SafeAreaView>
    );
  }
}

const getLatestVersion = () => {
  return new Promise((resolve, reject) => {
    let baseUrl = 'https://tomcloudapi.azurewebsites.net';
    // let baseUrl = 'http://92.204.135.120:8099' //localURL
    fetch(`${baseUrl}/CommonAPI/GetVersion`, {
      method: 'GET',
      headers: {
        Source: baseUrl,
      },
    })
      .then(response => response.json())
      .then(result => {
        console.log('result getLatestVersion--> ', JSON.stringify(result));
        VersionCheck.needUpdate({
          currentVersion: DeviceInfo.getVersion(),
          latestVersion:
            Platform.OS == 'ios'
              ? result?.ios?.version
              : result?.android?.version,
        }).then(async res => {
          console.log('VersionCheck getLatestVersion--> ', JSON.stringify(res));
          resolve(res);
        });
      })
      .catch(error => {
        console.log('error getLatestVersion--> ', error);
        reject(error);
      });
  });
};
