import React, { useEffect, useState } from 'react';
import {
  Text,
  View,
  Keyboard,
  TouchableOpacity,
  Image,
  ImageBackground,
  Alert,
  Dimensions,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { AppStorage } from '../../../services/async-storage';
import { apiService } from '../../../services/api.service';
import { useIsFocused } from '@react-navigation/native';
import { moderateScale } from '../ConvertPixelPoint';
// import {NotificationIntervalTime} from '../../../config/api.config';
const Dimensions_width = Dimensions.get('window').width;
const Dimensions_height = Dimensions.get('window').height;

const Header = ({
  navigation,
  drawerIcon,
  messageIcon,
  bellIcon,
  onBackArrowClick,
  isValidScreen,
}) => {
  const [NotificationsCount, setNotificationsCount] = useState(0);
  const [count, setCount] = useState(0);

  const [messagesCount, setMessageCount] = useState(0);
  const isFocused = useIsFocused();
  const [IsTOMREXMessages, setIsTOMREXMessages] = useState(false);
  const getLoginData = async () => {
    const userLogindata = await AppStorage?.getToken();
    setIsTOMREXMessages(
      userLogindata?.data?.IsTOMREXMessages === 'Y' ||
        userLogindata?.data?.IsTOMREXMessages === true
        ? true
        : false,
    );
    console.log(
      'userLogindata===<Header>',
      userLogindata?.data?.IsTOMREXMessages,
      IsTOMREXMessages,
      userLogindata?.data,
    );
  };

  if (isFocused) {
    getNotifications();
  }
  useEffect(() => {
    getLoginData();
    const interval = setInterval(() => {
      getNotifications();
    }, 30000);
    return () => clearInterval(interval);
  }, [NotificationsCount, messagesCount]);
  async function getNotifications() {
    let respo_storage = await AppStorage.getToken();
    var clientId = respo_storage.data.ClientId;
    apiService
      .post('GETNOTIFICATIONS', {
        ClientId: clientId,
        IncludeAck: 0,
        Offset: '',
      })
      .then(
        response => {
          if (response.status == 200) {
            if (response.data.Notifications) {
              setNotificationsCount(response.data.Notifications.length);
            } else {
              setNotificationsCount(0);
            }
            setMessageCount(response.data.MessageNotificationCount);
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
  }
  const goBack = () => {
    if (isValidScreen === 'AgendaCheck') {
      onBackArrowClick();
      return;
    } else if (isValidScreen === 'SurveyForm') {
      onBackArrowClick();
      return;
    }
    if (count < 1) {
      Keyboard.dismiss();
      navigation.goBack(null);
      setCount(count + 1);
      setTimeout(() => {
        setCount(0);
      }, 1000);
    }
  };
  return (
    console.log('userLogindata===<>inside component', IsTOMREXMessages),
    (
      <View
        style={{
          height: hp('8%'),
          width: '100%',
          backgroundColor: 'transparent',
          flex: 1,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingRight: '1%',
        }}
      >
        {drawerIcon !== true ? (
          <TouchableOpacity
            style={{
              width: moderateScale(50),
              backgroundColor: 'transparent',
              alignItems: 'center',
              // backgroundColor: "red",
            }}
            onPress={() => navigation.openDrawer()}
          >
            <Image
              source={require('../../../assets/images/menu_icon.png')}
              style={{
                height: moderateScale(25),
                width: moderateScale(20),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={{
              width: '17%',
              backgroundColor: 'transparent',
              alignItems: 'center',
            }}
            onPress={() => goBack()}
          >
            <Image
              source={require('../../../assets/images/back.png')}
              style={{
                height: hp('7%'),
                width: wp('7%'),
                resizeMode: 'contain',
                backgroundColor: 'transparent',
              }}
            />
          </TouchableOpacity>
        )}
        <View style={{ width: '55%' }} />
        {messageIcon == true && !IsTOMREXMessages ? (
          <TouchableOpacity
            style={{
              width: moderateScale(50),
              alignItems: 'center',
              flexDirection: 'row',
            }}
            onPress={() => navigation.navigate('MessageSideBar')}
          >
            <Image
              source={require('../../../assets/images/envelope.png')}
              style={{
                height: moderateScale(30),
                width: moderateScale(25),
                resizeMode: 'contain',
                tintColor: '#fff',
              }}
            />
            {/* <View style={{height:hp('3%'),alignItems:'flex-start',}}> */}
            <View
              style={{
                height: Dimensions_width * 0.05,
                width: Dimensions_width * 0.05,
                borderRadius:
                  Math.round(Dimensions_width + Dimensions_height) / 2,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#0083bd',
                bottom: hp('.8%'),
                right: wp('1.5%'),
              }}
            >
              <Text style={{ fontSize: hp('1%'), color: '#FFFFFF' }}>
                {messagesCount}
              </Text>
            </View>
          </TouchableOpacity>
        ) : null}
        {bellIcon == true ? (
          <TouchableOpacity
            style={{
              width: moderateScale(50),
              alignItems: 'flex-start',
              flexDirection: 'row',
            }}
            onPress={() => navigation.navigate('ReminderNotifications')}
          >
            <ImageBackground
              source={require('../../../assets/images/bell.png')}
              style={{
                height: moderateScale(30),
                width: moderateScale(25),
                resizeMode: 'cover',
                alignItems: 'flex-end',
              }}
              resizeMode={'contain'}
            >
              <View
                style={{
                  height: Dimensions_width * 0.05,
                  width: Dimensions_width * 0.05,
                  borderRadius:
                    Math.round(Dimensions_width + Dimensions_height) / 2,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#0083bd',
                  left: wp('3%'),
                }}
              >
                <Text style={{ fontSize: hp('1%'), color: '#FFFFFF' }}>
                  {NotificationsCount}
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        ) : null}
      </View>
    )
  );
};

export default Header;
