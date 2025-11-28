import React, { useState, useEffect, useCallback } from 'react';
import {
  LogBox,
  StatusBar,
  StyleSheet,
  View,
  Platform,
  Alert,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import MainStackNavigator from './src/navigation/StackNavigator';
import messaging from '@react-native-firebase/messaging';
import { navigate, navigationRef } from './src/navigation/NavigationRef';
import 'react-native-devsettings';
import AgendaDetailModal from './src/shared/components/ui/modal/agenda-modal';
import { apiService } from './src/services/api.service';
import { ASSESSMENT_ALERT } from './src/utils/CommonVariables/Variables';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

LogBox.ignoreAllLogs();
LogBox.ignoreLogs(['VirtualizedLists should never be nested']);

const STATUSBAR_HEIGHT = StatusBar.currentHeight || 0;
const styles = StyleSheet.create({
  statusBar: {
    height: STATUSBAR_HEIGHT,
  },
  statusBarIOSContainer: {
    width: '100%',
  },
  statusBarIOSBackground: {
    width: '100%',
  },
});

interface MyStatusBarProps {
  backgroundColor: string;
  barStyle?: 'default' | 'light-content' | 'dark-content';
}

const MyStatusBar = ({ backgroundColor, ...props }: MyStatusBarProps) => {
  const insets = useSafeAreaInsets();

  if (Platform.OS === 'ios') {
    return (
      <>
        <View
          style={[
            styles.statusBarIOSBackground,
            {
              backgroundColor,
              height: insets.top,
            },
          ]}
        />
        <StatusBar barStyle={props.barStyle || 'light-content'} />
      </>
    );
  }
  return (
    <View style={[styles.statusBar, { backgroundColor }]}>
      <StatusBar translucent backgroundColor={backgroundColor} {...props} />
    </View>
  );
};

interface NotificationData {
  NotificationType?: string;
  KioskLeaveId?: string;
  AgendaSource?: string;
}

interface RemoteMessage {
  data?: NotificationData;
  notification?: {
    title?: string;
    body?: string;
  };
}

function App(): React.JSX.Element {
  const [modalName, setModalName] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modelDetail, setModelDetail] = useState<any>({});

  const closeAgendaDetailModal = () => {
    setModalName('');
    setShowModal(false);
    setModelDetail({});
  };

  const getAgenda = useCallback(async (notification: RemoteMessage) => {
    const data = {
      LeaveId: notification.data?.KioskLeaveId,
      AgendaSource: notification.data?.AgendaSource,
    };
    await apiService.post('GETCLIENTLEAVEWITHSCHEDULES', data).then(
      response => {
        console.log('responseresponse', response);
        if (response.status === 200) {
          setModelDetail(response?.data);
          setModalName('Agenda');
          setShowModal(true);
        }
      },
      error => {
        if (error) {
          if (error === 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => {},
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
  }, []);
  const handleForegroundNotifications = useCallback(
    async (remoteMessage: RemoteMessage) => {
      console.log('remoteMessage====app.tsx>>>', remoteMessage);
      if (remoteMessage?.data?.NotificationType === 'Assessments') {
        ASSESSMENT_ALERT();
      } else if (remoteMessage?.data?.KioskLeaveId) {
        Alert.alert(
          remoteMessage?.notification?.title || 'Notification',
          remoteMessage?.notification?.body || '',
          [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {
              text: 'View Details',
              onPress: () => {
                getAgenda(remoteMessage);
              },
            },
          ],
        );
      } else if (remoteMessage?.data?.NotificationType === 'Meetings') {
        Alert.alert(
          remoteMessage?.notification?.title || 'Notification',
          remoteMessage?.notification?.body || '',
          [
            {
              text: 'OK',
              onPress: () => {},
            },
          ],
        );
      } else if (remoteMessage?.data?.NotificationType === 'UpComing Groups') {
        Alert.alert(
          remoteMessage?.notification?.title || 'Notification',
          remoteMessage?.notification?.body || '',
          [
            {
              text: 'OK',
              onPress: () => {},
            },
          ],
        );
      }
    },
    [getAgenda],
  );

  useEffect(() => {
    const unsubscribeOpenedApp = messaging().onNotificationOpenedApp(
      (remoteMessage: RemoteMessage) => {
        handleForegroundNotifications(remoteMessage);
      },
    );

    const unsubscribeMessage = messaging().onMessage(
      async (remoteMessage: RemoteMessage) => {
        console.log('data callMessage -->new  ', remoteMessage);
        handleForegroundNotifications(remoteMessage);
      },
    );

    messaging()
      .getInitialNotification()
      .then((notification: RemoteMessage | null) => {
        console.log('getInitialNotification', notification);
        if (notification) {
          Alert.alert(
            notification?.notification?.title || 'Notification',
            notification?.notification?.body || '',
            [
              {
                text: 'Cancel',
                onPress: () => null,
                style: 'cancel',
              },
              {
                text: 'View Details',
                onPress: () => navigate('Announcements'),
              },
            ],
          );
        }
      });

    return () => {
      unsubscribeOpenedApp();
      unsubscribeMessage();
    };
  }, [handleForegroundNotifications]);

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef}>
        {Platform.OS === 'ios' && (
          <MyStatusBar backgroundColor="#2196F3" barStyle="light-content" />
        )}

        {modalName === 'Agenda' &&
          showModal &&
          Object.keys(modelDetail).length > 0 && (
            <AgendaDetailModal
              onClose={closeAgendaDetailModal}
              agenda={modelDetail}
              showModal={showModal}
            />
          )}

        <MainStackNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
