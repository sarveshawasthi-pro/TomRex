import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  Linking,
  PermissionsAndroid,
  Image,
  Platform,
  Alert,
  DeviceEventEmitter,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import React, { Component, useRef } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { apiService } from '../../services/api.service';
import Header from '../../shared/components/ui/header';
import Geolocation from 'react-native-geolocation-service';

import ImagePicker from 'react-native-image-crop-picker';
import moment from 'moment';
import { AppStorage } from '../../services/async-storage';
import ApiLoader from '../../shared/components/ui/api-loader';
import LocationServicesDialogBox from 'react-native-android-location-services-dialog-box';
import NetInfo from '@react-native-community/netinfo';
import axios, { all } from 'axios';
import withPreventDoubleClick from './withPreventDoubleClick';
import { navigationRef } from '../../navigation/NavigationRef';
import { DRAWER_SCREEN } from '../../navigation/ScreenStringConstants';
const ButtonPrevent = withPreventDoubleClick(TouchableOpacity);
import AsyncStorage from '@react-native-async-storage/async-storage';
const Dimensions_width = Dimensions.get('window').width;
const Dimensions_height = Dimensions.get('window').height;

export default class AgendaChecks extends Component {
  constructor() {
    super();
    this.state = {
      forceLocation: true,
      highAccuracy: true,
      location: null,
      useLocationManager: false,
      locationDialog: true,
      Image: null,
      location: null,
      DateTime: null,
      isLoading: false,
      initialPosition: 'unknown',
      notificationCount: 0,
      messageCount: 0,
      disableButton: false,
    };
  }

  LocationDialog = () => {
    LocationServicesDialogBox.checkLocationServicesIsEnabled({
      message:
        '<h2>Location is disabled </h2>To begin your check-in, please turn on location services.<br/><br/>',
      ok: 'Ok',
      cancel: 'Cancel',
      enableHighAccuracy: true,
      showDialog: true,
      openLocationServices: true,
      preventOutSideTouch: false,
      preventBackClick: false,
      providerListener: true,
    }).then(function (success) {
      return success;
    });
  };

  _handleConnectionInfoChange = connectionInfo => {
    // alert(JSON.stringify(connectionInfo));

    axios.CancelToken.source();
  };
  UNSAFE_componentWillMount() {
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA).then(
          async response => {
            console.log('response', response);
            if (response == true) return;
            this.showDisclosure();
            console.log('userConsented', userConsented);
          },
        );
      },
    );
  }

  componentWillUnmount() {
    this.focusListener();
  }
  async componentDidMount() {
    //net info listener connect/disconnect

    this._subscription = NetInfo.addEventListener(
      this._handleConnectionInfoChange,
    );

    if (Platform.OS === 'android') {
      LocationServicesDialogBox.checkLocationServicesIsEnabled({
        message:
          '<h2>Location is disabled </h2>To begin your check-in, please turn on location services.<br/><br/>',
        ok: 'Ok',
        cancel: 'Cancel',
        enableHighAccuracy: true,
        showDialog: true,
        openLocationServices: true,
        preventOutSideTouch: false,
        preventBackClick: false,
        providerListener: true,
      }).then(function (success) {});
    }
  }

  showDisclosure = async () => {
    return new Promise((resolve, reject) => {
      Alert.alert(
        'Data Collection Notice',
        'TOMREX wants to access photos and library to collect and store your photo and GPS location to enable the agenda check feature. Your data will be securely processed and used only for this purpose. We ensure you that your data won’t be shared with any third party.',
        [
          {
            text: 'Cancel',
            onPress: async () => {
              this.onBackArrowClick();
            },
          },
          {
            text: 'OK',
            onPress: async () => {
              let granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA,
              );
              if (granted) {
                AsyncStorage.setItem('userConsented', JSON.stringify(true)); // Store the user's consent
              }
            },
          },
        ],
        { cancelable: false },
      );
    });
  };
  // Save consent status to AsyncStorage
  storeUserConsent = async consent => {
    try {
      await AsyncStorage.setItem('userConsented', JSON.stringify(consent));
    } catch (error) {
      console.error('Error storing consent', error);
    }
  };

  // Retrieve consent status from AsyncStorage
  getUserConsent = async () => {
    try {
      const consent = await AsyncStorage.getItem('userConsented');
      return consent === 'true';
    } catch (error) {
      console.error('Error retrieving consent', error);
      return false;
    }
  };
  componentWillUnmount() {
    if (Platform.OS === 'android') {
      LocationServicesDialogBox.stopListener(); // Stop the "locationProviderStatusChange" listener.
    }

    this._subscription && this._subscription();
  }

  formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  beginCheckin = async () => {
    if (Platform.OS === 'android') {
      this.getLocation();
    } else {
      const hasPermission = await this.hasLocationPermission();
      if (hasPermission) {
        this.openCamera();
      }
    }
  };

  openCamera(cropping, mediaType = 'photo') {
    ImagePicker.openCamera({
      cropping: false,
      width: 500,
      height: 500,
      includeExif: true,
      mediaType,
      useFrontCamera: true,
      // hideBottomControls: true,
      compressImageMaxWidth: 1000,
      compressImageMaxHeight: 1000,
    })
      .then(image => {
        console.log('my image', image);
        this.setState({
          Image: {
            uri: image.path,
            width: image.width,
            height: image.height,
            mime: image.mime,
          },
        });
        console.log('state image data', this.state.Image);
        this.toggleLoader(true);

        if (Platform.OS === 'ios') {
          if (this.state.location === null && this.state.Image != null) {
            this.getLocation();
          }
        } else if (Platform.OS === 'android') {
          if (this.state.location === null && this.state.Image != null) {
            this.getPosition();
          }
        }
        if (this.state.location != null && this.state.Image != null) {
          this.toggleLoader(false);
        }
      })

      .catch(e => console.log(e));
  }
  getPosition() {
    Geolocation.getCurrentPosition(
      position => {
        console.log('my position', position);
        this.setState({
          location: position,
          timestamp: position.timestamp,
        });

        // const dateTime = position.timestamp;
        var formated = moment(position.timestamp).format(
          'MM/DD/YYYY hh:mm:ss A',
        );
        this.setState({
          DateTime: formated,
        });
        if (this.state.location != null && this.state.Image != null) {
          this.toggleLoader(false);
        }
      },
      error => {
        if (Platform.OS === 'ios') {
          this.toggleLoader(false);
        }
        console.log(error);
      },
      {
        accuracy: {
          android: 'high',
          ios: 'best',
        },
        enableHighAccuracy: this.state.highAccuracy,
        timeout: 15000,
        maximumAge: 10000,
        distanceFilter: 0,
        forceRequestLocation: this.state.forceLocation,
        forceLocationManager: this.state.useLocationManager,
        showLocationDialog: this.state.locationDialog,
      },
    );
  }

  getLocation = async () => {
    const hasPermission = await this.hasLocationPermission();

    if (!hasPermission) {
      return;
    }
    if (Platform.OS === 'ios') {
      this.toggleLoader(true);
      this.getPosition();
    } else {
      LocationServicesDialogBox.checkLocationServicesIsEnabled({
        message:
          '<h2>Location is disabled </h2>To begin your check-in, please turn on location services.<br/><br/>',
        ok: 'Ok',
        cancel: 'Cancel',
        enableHighAccuracy: true,
        showDialog: true,
        openLocationServices: true,
        preventOutSideTouch: false,
        preventBackClick: false,
        providerListener: true,
      })
        .then(
          function (success) {
            if (success.enabled) {
              this.openCamera();
            }
          }.bind(this),
        )
        .catch(error => {
          console.log('location disabled', error.message);
        });

      DeviceEventEmitter.addListener(
        'locationProviderStatusChange',
        function (status) {},
      );
    }
  };

  uploadAgendaCheck = async () => {
    console.log('clicked1');
    this?.setState({ disableButton: true });
    this.toggleLoader(true);
    const { Image, location } = this.state;
    let response = await AppStorage.getToken();
    let clientId = response.data.ClientId;
    let timestamp = new Date(location.timestamp);

    const formatedDate = moment.utc(timestamp).format('YYYY/MM/DD hh:mm:ss A');
    setTimeout(() => {
      this.setState({ disableButton: false });
    }, 1000);
    var form = new FormData();
    form.append('AgendaCheckPhoto', {
      uri: Image.uri,
      type: Image.mime,
      name: 'userImage',
    });
    form.append('ClientId', clientId);
    form.append('TimeStamp', formatedDate);

    form.append('Latitude', location.coords.latitude),
      form.append('Longitude', location.coords.longitude),
      console.log('Parameters', form);
    if (
      !!Object.values(form)?.length &&
      Image.uri &&
      this.state.disableButton
    ) {
      console.log('inside condition for api call');
      apiService.post('INSERTAGENDACHECK', form).then(
        response => {
          console.log('you are inside response');
          if (response.data.Success) {
            this.toggleLoader(false);
            Alert.alert('Success', 'Check-in Completed Successfully', [
              {
                text: 'OK',
              },
            ]);
            this.setState({
              Image: null,
              location: null,
              disableButton: false,
            });
          }
        },
        error => {
          if (error) {
            console.log('you are inside error');
            this.toggleLoader(false);
            Alert.alert('Error', 'Failed To complete Checkin error', [
              {
                text: 'OK',
              },
            ]);
            this.setState({
              Image: null,
            });
          }
        },
      );
    }
  };

  toggleLoader = loading => {
    this.setState({ isLoading: loading });
  };
  hasLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      const hasPermission = await this.hasPermissionIOS();
      return hasPermission;
    }

    if (Platform.OS === 'android' && Platform.Version < 23) {
      return true;
    }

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

  hasPermissionIOS = async () => {
    const openSetting = () => {
      Linking.openSettings().catch(() => {
        Alert.alert('Unable to open settings');
      });
    };
    const status = await Geolocation.requestAuthorization('always');
    console.log('Location always', status);
    if (status === 'granted') {
      return true;
    }

    if (status === 'denied') {
      Alert.alert('Location permission denied');
    }

    if (status === 'disabled') {
      Alert.alert(
        `Turn on Location Services to allow Tomrex to determine your location.`,
        '',
        [
          { text: 'Go to Settings', onPress: openSetting },
          { text: 'Cancel', onPress: () => console.log('cancel') },
        ],
      );
    }
    this.toggleLoader(false);
    return false;
  };

  onBackArrowClick = () => {
    if (this.state.Image === null && this.state.location === null) {
      // this.props.navigation.goBack();
      this.props.navigation.navigate('Home');
    } else {
      this.setState({
        Image: null,
        location: null,
      });
      this.props.navigation.navigate('AgendaCheck');
    }
  };

  render() {
    const { isLoading } = this.state;

    return (
      <SafeAreaView style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.headerContainer}>
          <Header
            drawerIcon={true}
            messageIcon={true}
            bellIcon={true}
            navigation={this.props.navigation}
            onBackArrowClick={this.onBackArrowClick}
            isValidScreen={'AgendaCheck'}
          />
        </View>

        <View style={styles.checkinViewContainer}>
          {this.state.Image && this.state.location != null ? (
            <View style={styles.thumbnailContainer}>
              <Image style={styles.imageStyle} source={this.state.Image} />
              <View style={styles.latitudeContainer}>
                <Text style={styles.latitudeTextstyle}> Latitude:</Text>
                <Text style={styles.latitudeValueStyle}>
                  {this.state.location?.coords.latitude}
                </Text>
              </View>
              <View style={styles.latitudeContainer}>
                <Text style={styles.latitudeTextstyle}> Longitude:</Text>
                <Text style={styles.latitudeValueStyle}>
                  {this.state.location.coords.longitude}
                </Text>
              </View>
              <View
                style={[styles.latitudeContainer, { alignItems: 'flex-start' }]}
              >
                <Text style={styles.latitudeTextstyle}> Date/Time</Text>
                <Text style={styles.latitudeValueStyle}>
                  {this.state.DateTime}
                </Text>
              </View>
            </View>
          ) : (
            <View elevation={2} style={styles.emptyImageViewStyle}>
              <Text style={styles.emptyImageText}>
                Please Click The Button Below To Begin Check-In
              </Text>
              <Text style={styles.emptyImageSubText}>
                TOMREX collects and stores your photo and GPS location to enable
                the agenda check feature.
              </Text>
            </View>
          )}
        </View>
        <View style={styles.beginCheckinContainer}>
          {this.state.Image != null && this.state.location != null ? (
            <TouchableOpacity
              style={[
                styles.beginCheckinSubcontainer,
                {
                  backgroundColor: !this.state.disableButton
                    ? '#008BD0'
                    : '#808080',
                },
              ]}
              onPress={() => this.uploadAgendaCheck()}
              disabled={this.state.disableButton}
            >
              <Text style={styles.beginCheckinText}>Complete Check-in</Text>
            </TouchableOpacity>
          ) : (
            <ButtonPrevent
              style={[
                styles.beginCheckinSubcontainer,
                {
                  backgroundColor: '#008BD0',
                },
              ]}
              onPress={() => this.beginCheckin()}
            >
              <Text style={styles.beginCheckinText}>Begin Check-in</Text>
            </ButtonPrevent>
          )}
        </View>
      </SafeAreaView>
    );
  }
}

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  headerContainer: {
    height: '8%',
    width: '100%',
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkinViewContainer: {
    height: '80%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailContainer: {
    height: hp('80%'),
    width: wp('100%'),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  imageStyle: {
    height: hp('55%'),
    width: wp('85%'),
    marginVertical: hp('2%'),
  },
  latitudeContainer: {
    flexDirection: 'row',
    width: wp('75%'),
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  DateTimeContainer: {
    flexDirection: 'row',
    width: wp('75%'),
    justifyContent: 'space-between',
  },
  latitudeTextstyle: {
    fontWeight: 'bold',
    fontSize: hp('2.1%'),
    width: wp('25%'),
  },

  latitudeValueStyle: {
    fontSize: hp('2.1%'),
    textAlign: 'left',
    width: wp('50%'),
  },

  longitudeContainer: {
    flexDirection: 'row',
    width: wp('75%'),
    justifyContent: 'space-between',
  },
  emptyImageViewStyle: {
    width: wp('80%'),
    height: hp('70%'),
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyImageText: {
    fontSize: hp('3.1'),
    textAlign: 'center',
    color: 'grey',
    width: wp('50%'),
    fontStyle: 'italic',
    fontWeight: 'bold',
  },
  emptyImageSubText: {
    fontSize: hp('2.2'),
    textAlign: 'center',
    color: 'grey',
    width: wp('50%'),
    fontStyle: 'italic',
    fontWeight: 'bold',
    marginTop: hp('10%'),
  },
  beginCheckinContainer: {
    // height: '12%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  beginCheckinSubcontainer: {
    padding: '3%',
    height: hp('8%'),
    marginBottom: hp('2%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },

  beginCheckinText: {
    color: '#FFFFFF',
    fontSize: hp('2.8%'),
  },
  headerContainer: {
    height: hp('8%'),
    width: '100%',
    backgroundColor: '#2196F3',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: '1%',
  },
  headerTouchable: {
    width: '17%',
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  backButtonStyle: {
    height: hp('7%'),
    width: wp('7%'),
    resizeMode: 'contain',
    backgroundColor: 'transparent',
  },
  messageIconContainer: {
    width: '14%',
    backgroundColor: 'transparent',
    alignItems: 'center',
    flexDirection: 'row',
  },
  messageIconStyle: {
    height: hp('7%'),
    width: wp('6%'),
    resizeMode: 'contain',
    tintColor: '#fff',
  },
  messageCountContainer: {
    height: Dimensions_width * 0.05,
    width: Dimensions_width * 0.05,
    borderRadius: Math.round(Dimensions_width + Dimensions_height) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0083bd',
    bottom: hp('1.5%'),
  },
  messageCountText: { fontSize: hp('1%'), color: '#FFFFFF' },
  notificationContainer: {
    width: '13%',
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  notificationBgContainer: {
    height: hp('5%'),
    width: wp('6%'),
    resizeMode: 'cover',
    alignItems: 'flex-end',
  },
  notificationTextContainer: {
    height: Dimensions_width * 0.05,
    width: Dimensions_width * 0.05,
    borderRadius: Math.round(Dimensions_width + Dimensions_height) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0083bd',
    left: wp('3%'),
  },
  notificationText: { fontSize: hp('1%'), color: '#FFFFFF' },
});
