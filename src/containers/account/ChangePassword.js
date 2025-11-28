import React from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  BackHandler,
  Alert,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import styles from '../../assets/global-css/login';
import FlashMessage from 'react-native-flash-message';
import {apiService} from '../../services/api.service';
import {AppStorage, key} from '../../services/async-storage';
import ApiLoader from '../../shared/components/ui/api-loader';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default class ChangePassword extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      confirmpassword: '',
      password: '',
      hidePassword: true,
      isLoading: false,
      isFocus: false,
      isFocusPassword: false,
      ClientId: '',
      ModifyBy: '',
    };
  }
  componentDidUpdate() {
    const {navigation} = this.props;
    this.focusListener = navigation.addListener('focus', () => {
      this.setState({password: '', confirmpassword: ''});
    });
  }

  componentDidMount = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({
      ClientId: respo_storage.data.ClientId,
      ModifyBy: respo_storage.data.UserName,
    });
  };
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
    this.props.navigation.goBack(null);
    return true;
  };

  UNSAFE_componentWillMount = () => {
    this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.disableBackButton);
  };
  componentWillUnmount = () => {
    this.backHandler?.remove();
    this.focusListener();
  };

  setPasswordVisibility = () => {
    this.setState({hidePassword: !this.state.hidePassword});
  };

  removeStorage = () => {
    AppStorage.removeData(key.USER_TOKEN);
    AppStorage.removeData(key.GET_AGENDA_LABEL);
    //  AppStorage.removeData(key.GET_SOURCE);
    AppStorage.removeData(key.TOKEN_APPEND);
  };

  onLogin = response => {
    this.toggleLoader(true);
    const data = {
      Password: this.state.password,
      ClientId: this.state.ClientId,
      ModifyBy: this.state.ModifyBy,
    };
    apiService.post('CHANGEUSERPASSWORD', data).then(
      response => {
        if (response.data.Success) {
          this.removeStorage();
          alert(
            'Password has been successfully changed. Please login using new username and password.',
          );
          this.toggleLoader(false);
          this.props.navigation.navigate('Login');
        } else {
          alert(response.data.Message);
          this.removeStorage();
          this.toggleLoader(false);
          this.props.navigation.navigate('Login');
        }
      },
      error => {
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
  toggleLoader = loading => {
    this.setState({
      isLoading: loading,
    });
  };

  validates = () => {
    const {password, confirmpassword} = this.state;
    if (password == '') {
      alert('Please Enter Password');
    } else if (password.length <= 4) {
      alert('Password must be of minimum 5characters');
    } else if (confirmpassword == '') {
      alert('Please Confirm Password');
    } else if (password !== confirmpassword) {
      alert('Password mismatch');
    } else {
      this.onLogin();
    }
  };
  onFocus = () => {
    this.setState({isFocus: true, isFocusPassword: false});
  };
  onFocusPassword = () => {
    this.setState({isFocus: false, isFocusPassword: true});
  };
  render() {
    const {isLoading} = this.state;
    return (
      <View style={styles.container}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <ImageBackground
          source={require('../../assets/images/bg.jpg')}
          style={styles.image}>
          <KeyboardAwareScrollView style={{backgroundColor: 'transparent'}}>
            <View style={styles.mainview}>
              <View style={styles.logoview}>
                <Image source={require('../../assets/images/logo.png')} />
              </View>
              <View
                style={{
                  padding: 20,
                  height: Platform.OS === 'ios' ? hp('50%') : hp('70%'),
                  width: wp('90%'),
                  backgroundColor: 'white',
                  alignItems: 'center',
                }}>
                <Text style={styles.text}>Please enter a new password</Text>
                <View
                  elevation={5}
                  style={
                    this.state.isFocusPassword == true
                      ? styles.textInputpassOnFocus
                      : styles.viewPassword
                  }>
                  <TextInput
                    style={styles.password}
                    placeholder=" Password"
                    placeholderTextColor="#9B9B9B"
                    secureTextEntry={this.state.hidePassword}
                    maxLength={15}
                    value={this.state.password}
                    onChangeText={password => this.setState({password})}
                    onFocus={() => this.onFocusPassword()}
                  />
                  <TouchableOpacity
                    style={styles.PasswordInput}
                    onPress={this.setPasswordVisibility}>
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
                <View
                  elevation={5}
                  style={
                    this.state.isFocusPassword == true
                      ? styles.textInputpassOnFocus
                      : styles.viewPassword
                  }>
                  <TextInput
                    style={styles.password}
                    placeholder="Confirm Password"
                    placeholderTextColor="#9B9B9B"
                    secureTextEntry={this.state.hidePassword}
                    maxLength={15}
                    value={this.state.confirmpassword}
                    onChangeText={confirmpassword =>
                      this.setState({confirmpassword})
                    }
                    onFocus={() => this.onFocusPassword()}
                  />
                  <TouchableOpacity
                    style={styles.PasswordInput}
                    onPress={this.setPasswordVisibility}>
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
                <View style={styles.buttonView}>
                  <TouchableOpacity
                    style={styles.validateview}
                    onPress={this.validates}>
                    <Text style={styles.buttonText}>Reset Password</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.underLineBtn} />
              </View>
            </View>
          </KeyboardAwareScrollView>
        </ImageBackground>
        <FlashMessage position="top" />
      </View>
    );
  }
}
