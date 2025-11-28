import React, { Component } from 'react';
import {
  View,
  BackHandler,
  Alert,
  Platform,
  ScrollView,
  AppState,
  PermissionsAndroid,
  ToastAndroid,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RNLocation from 'react-native-location';
import DeviceInfo from 'react-native-device-info';
import { checkLocationAccuracy } from 'react-native-permissions';
import { checkNotifications } from 'react-native-permissions';
import PositiveIncident from '../home/positiveincidents';
import AccountSummaries from '../home/account_summary';
import Announcements from '../home/announcements';
import TodayAgenda from '../home/today_agenda';
import Reminders from '../home/reminders';
import RecentActivity from '../home/recentactivities';
import Header from '../../shared/components/ui/header';
import { apiService } from '../../services/api.service';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppStorage } from '../../services/async-storage';
import moment from 'moment';
import BackgroundGeolocation from 'react-native-background-geolocation';
import { API_ENDPOINTS } from '../../config/api.config';
import { errorLogApi } from '../../services/errorLogApi';
import styles from './styles';
import StringConstant from './StringConstant';
const isIOS = Platform.OS === 'ios';

export default class Home extends Component {
  constructor() {
    super();
    this.handleBackButton = this.handleBackButton.bind(this);
    this.state = {
      appState: AppState.currentState,
      NotificationStatus: null,
      positiveIncidentEnabled: '',
      AcountType: '',
      isMoving: false,
      enabled: false,
      Location: null,
      odometer: 0,
      interval: null,
      IsTOMREXMessages: false,
      lastPermissionStatus: null,
      permissionCheckInterval: null,
    };
    this.providerChangeListener = null;
    this.authorizationChangeListener = null;
    this.powerSaveChangeListener = null;
  }

  UNSAFE_componentWillMount() {
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackButton,
    );
  }

  updatePositiveIncident = async () => {
    let loginResponse = await AppStorage.getToken();
    if (loginResponse.data.EnablePositiveIncidents === undefined) {
      this.setState({
        positiveIncidentEnabled: 'Y',
        AcountType: 'R',
      });
    } else {
      this.setState({
        positiveIncidentEnabled: loginResponse.data.EnablePositiveIncidents,
        AcountType: loginResponse.data.FinancialsType,
      });
    }
  };

  setLocationPermissions = async (value, reason = '') => {
    // Post API for location permission status of user's device
    let respo_storage = await AppStorage.getToken();
    let timestamp = new Date();
    const formatedDate = moment.utc(timestamp).format('YYYY/MM/DD hh:mm:ss A');
    const data = {
      ClientId: respo_storage.data.ClientId,
      PermissionStatus: value,
      TimeStamp: formatedDate,
      Reason: reason || '', // Track the reason for status change
    };

    // Only record if status actually changed
    if (this.state.lastPermissionStatus !== value) {
      console.log(`GPS Tracking Status Changed: ${value}, Reason: ${reason}`);
      this.setState({ lastPermissionStatus: value });

      apiService.post('SETLOCATIONPERMISSION', data).catch(error => {
        if (error) {
          console.error('Error recording GPS tracking status:', error);
          // Don't show alert for background permission checks to avoid annoying users
          if (reason && !reason.includes('periodic')) {
            Alert.alert('Warning!', error, [
              {
                text: 'OK',
                onPress: () => {},
              },
            ]);
          }
        }
      });
    }
  };

  async componentDidMount() {
    this.onClickEnable();
    let loginResponse = await AppStorage.getToken();
    this.setState({
      IsTOMREXMessages: loginResponse?.data?.IsTOMREXMessages,
    });
    AppState.addEventListener('change', this._handleAppStateChange);
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        if (this.focusBackHandler) {
          this.focusBackHandler.remove();
        }
        this.focusBackHandler = BackHandler.addEventListener(
          'hardwareBackPress',
          this.handleBackButton.bind(this),
        );
        this.updatePositiveIncident();
        this.checkBackgroundPermissionStatus();
      },
    );

    this.initBackgroundGeolocation();
    this.setupBackgroundGeolocationListeners();

    BackgroundGeolocation.onHttp(res => {
      console.log(res, 'res http');
    });

    // Start periodic permission checking to detect when user turns off location in Settings
    this.startPeriodicPermissionCheck();
  }

  componentWillUnmount() {
    clearInterval(this.state.interval);
    if (this.state.permissionCheckInterval) {
      clearInterval(this.state.permissionCheckInterval);
    }
    this.backHandler?.remove();
    this.focusBackHandler?.remove();
    AppState.removeEventListener('change', this._handleAppStateChange);
    this.focusListener?.remove();

    // Remove BackgroundGeolocation listeners
    if (this.providerChangeListener) {
      BackgroundGeolocation.removeListener(
        'providerchange',
        this.providerChangeListener,
      );
    }
    if (this.authorizationChangeListener) {
      BackgroundGeolocation.removeListener(
        'authorization',
        this.authorizationChangeListener,
      );
    }
    if (this.powerSaveChangeListener) {
      BackgroundGeolocation.removeListener(
        'powersavechange',
        this.powerSaveChangeListener,
      );
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.Location !== this.state.Location) {
      this.setState({
        odometer: this.state.Location.odometer,
      });
    }
  }

  initBackgroundGeolocation = async () => {
    // Ready the SDK and fetch the current state.

    try {
      let respo_storage = await AppStorage.getToken();
      let source = await AppStorage.getSource();
      let urlDetail = await AppStorage.getApi_Url();
      const API_URL = urlDetail.apiUrl;
      await BackgroundGeolocation.ready({
        url: API_URL + API_ENDPOINTS.SAVELOCATION,
        logLevel: BackgroundGeolocation.LOG_LEVEL_VERBOSE,
        desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
        distanceFilter: 10,
        stopTimeout: 5,
        autoSync: true,
        batchSync: true,
        disableProviderChangeRecord: false, // Enable provider change recording
        autoSyncThreshold: 5,
        maxBatchSize: 10,
        stopOnTerminate: false,
        startOnBoot: true,
        enableHeadless: true,
        maxDaysToPersist: 3,
        logMaxDays: 5,
        locationAuthorizationRequest: 'Always',
        locationTemplate:
          '{"Latitude":<%= latitude %>,"Longitude":<%= longitude %>,"TimeStamp": "<%= timestamp %>","Uuid": "<%= uuid %>","Event": "<%= event %>","IsMoving": <%= is_moving %>,"Age":<%= age %>,"Speed":<%= speed %>,"Odometer":<%= odometer %>,"Mock":<%= mock %>,"Activity": "<%= activity.type %>","Activityconfidence": "<%= activity.confidence %>","Accuracy": <%= accuracy %>,"AltitudeAccuracy": <%= altitude_accuracy %>,"Altitude": <%= altitude %>,"Heading": <%= heading %>,"Level": <%= battery.level %>,"IsCharging": <%= battery.is_charging %>}',
        backgroundPermissionRationale: {
          title:
            "Allow {applicationName} to access this device's location even when closed or not in use.",
          message:
            'This app collects location data to enable recording your trips to work and calculate distance-travelled.',
          positiveAction: 'Change to "{backgroundPermissionOptionLabel}"',
          negativeAction: 'Cancel',
        },
        headers: {
          authorization: `Bearer ${respo_storage?.data?.Token}`,
          source,
        },
        params: {
          ClientId: respo_storage.data.ClientId,
        },
      }).then(state => {
        this.setState({
          odometer: state.odometer,
          enabled: state.enabled,
          isMoving: state.isMoving || false,
        });
        console.log('- BackgroundGeolocation is configured and ready: ', state);
      });
    } catch (error) {
      console.log('errororrr', error);
      errorLogApi(error);
    }
  };

  setupBackgroundGeolocationListeners = () => {
    // Listen for GPS provider changes (when GPS is turned on/off on device)
    this.providerChangeListener = BackgroundGeolocation.onProviderChange(
      event => {
        console.log('Provider change event:', event);
        const { enabled, gps, network, status } = event;

        if (!enabled || !gps) {
          // GPS was turned off
          this.setLocationPermissions('N', 'GPS turned off on device');
          // Try to restart if permissions are still granted
          this.checkAndRestartGPS();
        } else if (enabled && gps && this.state.enabled) {
          // GPS was turned back on
          this.setLocationPermissions('Y', 'GPS turned on on device');
          // Ensure tracking is still running
          BackgroundGeolocation.getState().then(state => {
            if (!state.enabled) {
              BackgroundGeolocation.start();
            }
          });
        }
      },
    );

    // Listen for authorization changes (when user changes permissions in Settings)
    this.authorizationChangeListener = BackgroundGeolocation.onAuthorization(
      event => {
        console.log('Authorization change event:', event);
        const { status } = event;

        if (
          status === BackgroundGeolocation.AUTHORIZATION_STATUS_DENIED ||
          status === BackgroundGeolocation.AUTHORIZATION_STATUS_RESTRICTED
        ) {
          this.setLocationPermissions(
            'N',
            'Location permission denied/revoked in Settings',
          );
          BackgroundGeolocation.stop();
        } else if (
          status === BackgroundGeolocation.AUTHORIZATION_STATUS_ALWAYS ||
          status === BackgroundGeolocation.AUTHORIZATION_STATUS_WHEN_IN_USE
        ) {
          // Permission granted, check if we should restart
          this.checkAndRestartGPS();
          this.setLocationPermissions('Y', 'Location permission granted');
        }
      },
    );

    // Listen for power save mode changes (may disable background location)
    if (Platform.OS === 'android') {
      this.powerSaveChangeListener = BackgroundGeolocation.onPowerSaveChange(
        event => {
          console.log('Power save change event:', event);
          const { isPowerSaveMode } = event;
          if (isPowerSaveMode) {
            this.setLocationPermissions('N', 'Power save mode enabled');
          } else {
            this.checkAndRestartGPS();
            this.setLocationPermissions('Y', 'Power save mode disabled');
          }
        },
      );
    }
  };

  checkAndRestartGPS = async () => {
    try {
      const hasPermission = await this.checkBackgroundPermissionStatus();
      if (hasPermission) {
        const state = await BackgroundGeolocation.getState();
        if (!state.enabled) {
          const SaveGetClientLocationStatus = JSON.parse(
            await AsyncStorage.getItem('SaveGetClientLocationStatus'),
          );
          if (SaveGetClientLocationStatus?.data?.GPSTracking === 'Y') {
            BackgroundGeolocation.start();
            this.setLocationPermissions(
              'Y',
              'GPS tracking restarted after permission restored',
            );
          }
        }
      }
    } catch (error) {
      console.error('Error checking and restarting GPS:', error);
    }
  };

  startPeriodicPermissionCheck = () => {
    // Check permissions every 5 minutes to detect when user turns off location in Settings
    const interval = setInterval(async () => {
      try {
        const value = await AsyncStorage.getItem('USERNAME');
        if (value !== null) {
          await this.checkBackgroundPermissionStatus('periodic check');
        }
      } catch (error) {
        console.error('Error in periodic permission check:', error);
      }
    }, 5 * 60 * 1000); // 5 minutes

    this.setState({ permissionCheckInterval: interval });
  };

  handleBackButton() {
    BackHandler?.exitApp();
    return true;
  }

  getClientGPS_TrackingStatus = async () => {
    // Get client's GPS tracking from Tomrex
    const deviceTokenId = await AppStorage.getDeviceToken_id();
    const model = DeviceInfo.getModel();
    const brand = DeviceInfo.getBrand();
    const systemVersion = DeviceInfo.getSystemVersion();
    apiService
      .post('GETCLIENTLOCATIONSTATUS', {
        deviceId: deviceTokenId,
        deviceType: `${
          Platform.OS
        } ${systemVersion} ${model} ${brand} version ${DeviceInfo?.getVersion()}`,
      })
      .then(
        response => {
          if (response.status === 200) {
            AsyncStorage.setItem(
              'SaveGetClientLocationStatus',
              JSON.stringify(response),
            );
          }
        },
        error => {
          console.error('Error getting GPS tracking status:', error);
        },
      );
  };
  hasLocationPermission = async () => {
    const hasPermission = await PermissionsAndroid.check(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    if (hasPermission) {
      return true;
    }
    const status = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );

    if (status === PermissionsAndroid.RESULTS.GRANTED) {
      return true;
    }

    if (status === PermissionsAndroid.RESULTS.DENIED) {
      ToastAndroid.show(
        'Location permission denied by user.',
        ToastAndroid.LONG,
      );
    } else if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
      ToastAndroid.show(
        'Location permission revoked by user.',
        ToastAndroid.LONG,
      );
    }

    return false;
  };
  checkBackgroundPermissionStatus = async (reason = '') => {
    // Location permission access
    let hasPermission = false;

    if (isIOS) {
      const granted = await RNLocation.checkPermission({
        ios: 'always',
        android: {
          detail: 'fine',
        },
      });

      try {
        const accuracy = await checkLocationAccuracy();
        console.log(`Location accuracy is: ${accuracy}`);
        hasPermission = granted === true && accuracy === 'full';

        if (hasPermission) {
          this.setLocationPermissions('Y', reason || 'Permission check passed');
        } else {
          this.setLocationPermissions(
            'N',
            reason || 'Permission check failed - location disabled in Settings',
          );
        }
      } catch (error) {
        console.warn('Cannot check location accuracy:', error);
        hasPermission = granted === true;
        if (hasPermission) {
          this.setLocationPermissions(
            'Y',
            reason || 'Permission check passed (accuracy check failed)',
          );
        } else {
          this.setLocationPermissions('N', reason || 'Permission check failed');
        }
      }
    } else {
      const hasBackgroundPermissions = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
      );

      const hasforegroundPermissions = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );

      if (hasBackgroundPermissions && hasforegroundPermissions) {
        hasPermission = await this.hasLocationPermission();
        if (hasPermission) {
          this.setLocationPermissions('Y', reason || 'Permission check passed');
        } else {
          this.setLocationPermissions(
            'N',
            reason || 'Permission check failed - location disabled in Settings',
          );
        }
      } else {
        this.setLocationPermissions(
          'N',
          reason ||
            'Permission check failed - background location disabled in Settings',
        );
        hasPermission = false;
      }
    }

    return hasPermission;
  };

  _handleAppStateChange = async nextAppState => {
    if (
      this.state.appState.match(/inactive|background/) &&
      nextAppState === 'active'
    ) {
      try {
        const value = await AsyncStorage.getItem('USERNAME');
        if (value !== null) {
          checkNotifications(['alert', 'sound']).then(({ status }) => {
            this.setState({
              NotificationStatus: status,
            });
          });

          setTimeout(() => {
            this.getClientGPS_TrackingStatus();
          }, 2000);

          // Check permissions and GPS status when app comes to foreground
          const hasPermission = await this.checkBackgroundPermissionStatus(
            'App reopened',
          );

          // Check if GPS tracking should be restarted
          if (hasPermission) {
            try {
              const state = await BackgroundGeolocation.getState();
              const SaveGetClientLocationStatus = JSON.parse(
                await AsyncStorage.getItem('SaveGetClientLocationStatus'),
              );

              // If GPS tracking is enabled in server but not running, restart it
              if (
                SaveGetClientLocationStatus?.data?.GPSTracking === 'Y' &&
                !state.enabled
              ) {
                BackgroundGeolocation.start();
                this.setLocationPermissions(
                  'Y',
                  'GPS tracking restarted after app reopened',
                );
              } else if (state.enabled) {
                // GPS is running, just confirm status
                this.setLocationPermissions(
                  'Y',
                  'GPS tracking active after app reopened',
                );
              }
            } catch (error) {
              console.error('Error checking GPS state on app reopen:', error);
            }
          }
        }
      } catch (error) {
        console.error('Error in app state change:', error);
      }
    }
    this.setState({ appState: nextAppState });
  };

  getLocationPermissions = async () => {
    BackgroundGeolocation.start();
    this.setLocationPermissions('Y', 'User granted location permissions');
    await AsyncStorage.setItem('LocationPermissionsAllowed', 'true');
  };

  onClickEnable = async (value = true) => {
    const state = await BackgroundGeolocation.getState();
    this.setState({
      enabled: value,
    });
    if (value) {
      if (state.trackingMode === 1) {
        const SaveGetClientLocationStatus = JSON.parse(
          await AsyncStorage.getItem('SaveGetClientLocationStatus'),
        );
        const hasDisclosedBackgroundPermission =
          (await AsyncStorage.getItem('LocationPermissionsAllowed')) === 'true';
        if (SaveGetClientLocationStatus?.data?.GPSTracking === 'Y') {
          if (!hasDisclosedBackgroundPermission) {
            Alert.alert(
              StringConstant.BACKGROUND_LOCATION_ACCESS,
              StringConstant.BACKGROUND_LOCATION_ACCESS_DESCRIPTION,
              [
                {
                  text: 'OK',
                  onPress: () => this.getLocationPermissions(),
                },
              ],
            );
          } else {
            this.getLocationPermissions();
          }
        }
      }
    } else {
      BackgroundGeolocation.stop();
      this.setLocationPermissions('N', 'User disabled GPS tracking');
      this.setState({ isMoving: false });
    }
  };

  render() {
    const { positiveIncidentEnabled, IsTOMREXMessages } = this.state;
    return (
      <View style={styles.main}>
        <View style={styles.headerView}>
          <Header
            drawerIcon={false}
            messageIcon={!IsTOMREXMessages}
            bellIcon={true}
            navigation={this.props.navigation}
          />
        </View>
        <View style={styles.scroll}>
          <ScrollView scrollEnabled={true}>
            <TodayAgenda agendNavigation={this.props.navigation} />
            <Announcements announcementNavigation={this.props.navigation} />
            <AccountSummaries
              accountNavigation={this.props.navigation}
              FinancialType={this.state.AcountType}
            />
            <Reminders reminderNavigation={this.props.navigation} />
            <RecentActivity recentActNavigation={this.props.navigation} />
            {positiveIncidentEnabled === 'Y' ? (
              <PositiveIncident
                positiveInciNavigation={this.props.navigation}
              />
            ) : null}
          </ScrollView>
        </View>
      </View>
    );
  }
}
