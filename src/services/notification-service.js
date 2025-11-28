import messaging from '@react-native-firebase/messaging';
import { AppStorage, key } from './async-storage';
import { Alert, Platform } from 'react-native';
export let FCM_TOKEN = '';

export async function checkNotificationPermission() {
  try {
    if (Platform.OS === 'ios') {
      // On iOS, register for remote messages first
      if (!messaging().isDeviceRegisteredForRemoteMessages) {
        await messaging().registerDeviceForRemoteMessages();
      }
    }

    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    console.log('enabled --> ', enabled);

    if (enabled) {
      // On iOS, wait a bit for APNS token to be registered before getting FCM token
      if (Platform.OS === 'ios') {
        // Wait for APNS token to be available
        setTimeout(() => {
          getToken();
        }, 1000);
      } else {
        getToken();
      }
      console.log('Authorization status:', authStatus, enabled);

      // Set up token refresh listener
      messaging().onTokenRefresh(token => {
        console.log('FCM Token refreshed:', token);
        FCM_TOKEN = token;
        AppStorage?.saveKey(key.DEVICE_FCM_TOKEN_SAVE, token);
      });
    }
  } catch (err) {
    console.log('Error in checkNotificationPermission:', err);
    // Don't show alert for permission errors, just log them
  }
}

export async function getToken() {
  try {
    const fcmToken = await messaging().getToken();
    if (fcmToken) {
      console.log('Your Firebase Token is: ', fcmToken);
      FCM_TOKEN = fcmToken;
      AppStorage?.saveKey(key.DEVICE_FCM_TOKEN_SAVE, fcmToken);
    } else {
      console.log('Failed', 'No token received');
    }
  } catch (err) {
    console.log('Error getting FCM token:', err);
    // On iOS, if APNS token is not ready, retry after a delay
    if (Platform.OS === 'ios' && err?.message?.includes('APNS token')) {
      setTimeout(() => {
        getToken();
      }, 2000);
    } else {
      // Only show alert for non-APNS related errors
      Alert.alert('Error', err?.message || 'Failed to get FCM token');
    }
  }
}

export async function handleNotificationOpenedApp(remoteMessage) {
  // Alert?.alert('On OPen Notification  ', remoteMessage);
}

export async function setNotificationListener() {
  messaging().onMessage(notification => {
    console.log('ON_Messgaing--', notification);
    // Alert?.alert('ON_Messgaing--', notification);
  });
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    Alert?.alert('handling notificaiton here :', remoteMessage);
    console.log('handling notificaiton here :', remoteMessage);
  });
  messaging().onNotificationOpenedApp(handleNotificationOpenedApp);
  messaging().getInitialNotification().then(handleNotificationOpenedApp);
}
