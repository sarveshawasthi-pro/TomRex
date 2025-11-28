// import PushNotification, {Importance} from 'react-native-push-notification';
import { PermissionsAndroid, Alert, Platform } from 'react-native';
import { apiService } from '../../services/api.service';
import { AppStorage, key } from '../../services/async-storage';
import moment from 'moment';
class NotificationHandler {
  async onNotification(notification) {
    if (notification.data.title === 'silent notification') {
      if (Platform.OS === 'ios') {
        console.log('Platform', Platform.OS);
      } else if (
        Platform.OS === 'android' &&
        notification.data.title == 'silent notification'
      ) {
        // ============silent notification code============
        const hasBackgroundPermissions = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
        );
        const hasforegroundPermissions = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        if (hasBackgroundPermissions && hasforegroundPermissions) {
        } else {
          console.log('Permissoion 2');
          this.sendPermissionStatus();
        }
      }
    }

    if (typeof this._onNotification === 'function') {
      this._onNotification(notification);
    }
  }

  sendPermissionStatus = async () => {
    let loginResponse = await AppStorage.getToken();
    const clientId = loginResponse.data.ClientId;
    let timestamp = new Date();
    const formatedDate = moment.utc(timestamp).format('YYYY/MM/DD hh:mm:ss A');
    console.log('New timestamp parameter handler', formatedDate);
    const data = {
      ClientId: clientId,
      PermissionStatus: 'N',
      TimeStamp: formatedDate,
    };
    console.log('Location Permission Params', data);
    apiService.post('SETLOCATIONPERMISSION', data).then(
      response => {},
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

  onRegister(token) {
    if (typeof this._onRegister === 'function') {
      this._onRegister(token);
    }
  }

  onAction(notification) {
    if (notification.action === 'Yes') {
      // PushNotification.invokeApp(notification);
    }
  }

  onRegistrationError(err) {
    console.log(err);
  }

  attachRegister(handler) {
    this._onRegister = handler;
  }

  attachNotification(handler) {
    console.log('notification handler');
    this._onNotification = handler;
  }
}

const handler = new NotificationHandler();

// PushNotification.createChannel(
//   {
//     channelId: '1', // (required)
//     channelName: 'My channel', // (required)
//     channelDescription: 'A channel to categorise your notifications', // (optional) default: undefined.
//     playSound: false, // (optional) default: true
//     soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
//     importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
//     vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
//   },
//   (created) => console.log(`createChannel returned '${created}'`),
// );
// PushNotification.configure({
//   onRegister: handler.onRegister.bind(handler),

//   onNotification: handler.onNotification.bind(handler),

//   onAction: handler.onAction.bind(handler),

//   onRegistrationError: handler.onRegistrationError.bind(handler),

//   permissions: {
//     alert: true,
//     badge: true,
//     sound: true,
//   },

//   popInitialNotification: true,

//   requestPermissions: true,
// });

// export default handler;
