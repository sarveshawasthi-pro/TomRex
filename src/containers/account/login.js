import React from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  BackHandler,
  TouchableWithoutFeedback,
  Alert,
  Platform,
  Keyboard,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { showMessage } from 'react-native-flash-message';
import styles from '../../assets/global-css/login';
import FlashMessage from 'react-native-flash-message';
import { apiService } from '../../services/api.service';
import DeviceInfo from 'react-native-device-info';
import { AppStorage, key } from '../../services/async-storage';
import ApiLoader from '../../shared/components/ui/api-loader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DropDownPicker from './Dropdown';
import { checkNotifications } from 'react-native-permissions';
import { SourceList } from '../../utils/CommonVariables/Variables';

export default class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      username: '',
      password: '',
      hidePassword: true,
      isLoading: false,
      isFocus: false,
      isFocusPassword: false,
      sourceListArry: SourceList,
      value: null,
      NotificationStatus: null,
      NotificationTurnedOn: null,
    };
  }

  componentDidUpdate = async (prevProps, prevState) => {
    const { navigation } = this.props;

    let source = await AppStorage.getSource();

    let result = null;
    for (const item of this.state.sourceListArry) {
      if (item.value === source) {
        result = item?.label;
        break;
      }
    }
    this.setState({ value: result });
    this.focusListener = navigation.addListener('focus', () => {
      this.setState({ username: '', password: '' });
    });

    if (prevState.value !== this.state.value) {
      this.setDeafultSource();
    }
  };

  askPermissions = async () => {
    checkNotifications(['alert', 'sound']).then(({ status }) => {
      this.setState({
        NotificationStatus: status,
      });
    });
  };

  setDeafultSource = async () => {
    let urlDetail = await AppStorage.getApi_Url();
    if (urlDetail != null && this.state.value === null) {
      let selectedSource = urlDetail?.value;
      this.setState({
        value: selectedSource,
      });
    }
  };

  async componentDidMount() {
    this.askPermissions();
  }

  disableBackButton = () => {
    Alert.alert('Alert!', 'Are you sure you want to quit?', [
      {
        text: 'Cancel',
        onPress: () => null,
        style: 'cancel',
      },
      {
        text: 'YES',
        onPress: () => BackHandler?.exitApp(),
      },
    ]);
    return true;
  };

  UNSAFE_componentWillMount = () => {
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.disableBackButton,
    );
  };
  componentWillUnmount = () => {
    this.backHandler?.remove();
    this.focusListener();
  };
  setPasswordVisibility = () => {
    this.setState({ hidePassword: !this.state.hidePassword });
  };
  onLogin = async () => {
    Keyboard.dismiss();
    let deviceTokenId = await AppStorage.getDeviceToken_id();

    if (this.state.NotificationStatus === 'granted') {
      this.setState({
        NotificationTurnedOn: 'Y',
      });
    } else if (this.state.NotificationStatus === 'blocked') {
      this.setState({
        NotificationTurnedOn: 'N',
      });
    }
    let model = DeviceInfo.getModel();
    let brand = DeviceInfo.getBrand();
    let systemVersion = DeviceInfo.getSystemVersion();
    let data = {
      UserName: this.state.username,
      Password: this.state.password,
      DeviceId: deviceTokenId,
      DeviceType: `${
        Platform.OS
      } ${systemVersion} ${model} ${brand} version ${DeviceInfo?.getVersion()}`,
      NotificationTurnedOn: this.state.NotificationTurnedOn,
    };
    this.toggleLoader(true);
    apiService.post('LOGIN', data).then(
      response => {
        if (response?.data?.Success) {
          let tokenAppend = false;

          AsyncStorage.setItem('USERNAME', JSON.stringify(data), err => {
            if (err) {
              throw err;
            }
          }).catch(() => {});
          AppStorage.saveKey(key.USER_TOKEN, JSON.stringify(response)).then(
            () => {
              AppStorage.saveKey(
                key.TOKEN_APPEND,
                JSON.stringify(tokenAppend),
              ).then(() => {
                this.setState({
                  hidePassword: true,
                });
                if (response.data.PasswordExpiration) {
                  this.toggleLoader(false);
                  this.props.navigation.navigate('ChangePassword');
                } else {
                  apiService
                    .post('GETCLIENTLOCATIONSTATUS', {
                      deviceId: deviceTokenId,
                      deviceType: `${
                        Platform.OS
                      } ${systemVersion} ${model} ${brand} version ${DeviceInfo?.getVersion()}`,
                    })
                    .then(
                      locationResponse => {
                        if (locationResponse.status === 200) {
                          AsyncStorage.setItem(
                            'SaveGetClientLocationStatus',
                            JSON.stringify(locationResponse),
                          );
                          this.props.navigation.navigate('Drawer');
                          this.toggleLoader(false);
                        }
                      },
                      error => {
                        this.toggleLoader(false);
                      },
                    );
                }
                this.setState({ value: null });
              });
            },
          );
        } else {
          this.toggleLoader(false);
          showMessage({
            statusBarHeight: 0,
            message: response?.data?.Message || 'Login failed',
            type: 'danger',
            backgroundColor: 'black',
            color: 'white',
          });
        }
      },
      error => {
        this.toggleLoader(false);
        if (error) {
          Alert.alert('Warning!', error, [
            {
              text: 'OK',
            },
          ]);
        }
      },
    );
  };
  toggleLoader = loading => {
    this.setState({
      isLoading: loading,
    });
  };

  validates = async () => {
    if (this.state.username === '') {
      showMessage({
        statusBarHeight: 0,
        message: ' Please Enter UserName',
        type: 'default',
        backgroundColor: 'black',
        color: 'white',
      });
    } else if (this.state.password === '') {
      showMessage({
        statusBarHeight: 0,
        message: 'Please Enter Password',
        type: 'default',
        backgroundColor: 'black',
        color: 'white',
      });
    } else if (this.state.password.length <= 4) {
      showMessage({
        statusBarHeight: 0,
        message: 'Password must be of minimum 5 characters',
        type: 'info',
        backgroundColor: 'black',
        color: 'white',
      });
    } else {
      let source = await AppStorage.getSource();
      if (source && this.state.value) {
        this.onLogin();
      } else {
        showMessage({
          statusBarHeight: 0,
          message: 'Please select your center',
          type: 'info',
          backgroundColor: 'black',
          color: 'white',
        });
      }
    }
  };
  onFocus = () => {
    this.setState({ isFocus: true, isFocusPassword: false });
  };
  onFocusPassword = () => {
    this.setState({ isFocus: false, isFocusPassword: true });
  };
  callFun = async item => {
    await AppStorage.saveKey(key.GET_SOURCE, JSON.stringify(item.value)).then(
      () => {},
    );
    await AppStorage.saveKey(key.API_URL, JSON.stringify(item)).then(() => {});
  };

  render() {
    const { isLoading, sourceListArry, value } = this.state;
    return (
      <TouchableWithoutFeedback onPress={() => this.controller.close()}>
        <View style={styles.container}>
          <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
          <ImageBackground
            source={require('../../assets/images/bg.jpg')}
            style={styles.image}
          >
            <KeyboardAwareScrollView
              style={styles.scrollView}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.mainview}>
                <View style={styles.logoview}>
                  <Image
                    source={require('../../assets/images/logo-tomrex.png')}
                    style={styles.logoImage}
                  />
                </View>
                <View style={styles.card}>
                  <Text style={styles.text}>Sign In</Text>
                  <View
                    style={
                      this.state.isFocus === true
                        ? styles.textInputOnFocus
                        : styles.viewUserName
                    }
                  >
                    <TextInput
                      style={styles.userName}
                      placeholder="User Name"
                      placeholderTextColor="#9B9B9B"
                      autoCapitalize="none"
                      maxLength={30}
                      value={this.state.username}
                      onChangeText={username => this.setState({ username })}
                      onFocus={() => this.onFocus()}
                    />
                  </View>
                  <View
                    style={
                      this.state.isFocusPassword === true
                        ? styles.textInputpassOnFocus
                        : styles.viewPassword
                    }
                  >
                    <TextInput
                      style={styles.password}
                      placeholder="Password"
                      placeholderTextColor="#9B9B9B"
                      secureTextEntry={this.state.hidePassword}
                      maxLength={15}
                      value={this.state.password}
                      onChangeText={password => this.setState({ password })}
                      onFocus={() => this.onFocusPassword()}
                    />
                    <TouchableOpacity
                      style={styles.PasswordInput}
                      onPress={this.setPasswordVisibility}
                    >
                      <Image
                        source={
                          this.state.hidePassword
                            ? require('../../assets/images/eye_close.png')
                            : require('../../assets/images/eye_open.png')
                        }
                        style={styles.eyeimg}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.dropdownContainer}>
                    <DropDownPicker
                      items={sourceListArry}
                      placeholder={value ? value : 'Select your center...'}
                      containerStyle={styles.dropdownContainerStyle}
                      itemStyle={styles.dropdownItemStyle}
                      onOpen={() => Keyboard.dismiss()}
                      onChangeItem={item =>
                        this.setState({ value: item.value }, () =>
                          this.callFun(item),
                        )
                      }
                      dropDownStyle={styles.dropdownStyle}
                      searchableError="No record found"
                      dropDownMaxHeight={130}
                      labelStyle={styles.dropdownLabelStyle}
                      controller={instance => (this.controller = instance)}
                    />
                  </View>
                  <View style={styles.buttonView}>
                    <TouchableOpacity
                      style={styles.validateview}
                      onPress={this.validates}
                    >
                      <Text style={styles.buttonText}>Sign In</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.underLineBtn} />
                </View>
              </View>
            </KeyboardAwareScrollView>
          </ImageBackground>
          <FlashMessage position="top" />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}
