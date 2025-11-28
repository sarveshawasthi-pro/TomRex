import { StyleSheet, Platform } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  mainview: {
    marginTop: Platform.OS === 'ios' ? '50%' : '75%',

    height: hp('40%'),
    width: wp('100%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoview: {
    height: hp('8%'),
    width: wp('100%'),
    alignItems: 'center',
  },
  text: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  card: {
    padding: 20,
    height: Platform.OS === 'ios' ? hp('50%') : hp('70%'),
    width: wp('90%'),
    backgroundColor: 'white',
    alignItems: 'center',
  },
  TextView: {
    height: '90%',
    width: '90%',
    backgroundColor: '#fff',
  },
  viewUserName: {
    margin: '5%',
    height: hp('5%'),
    width: wp('70%'),
    paddingHorizontal: '3%',
    borderColor: 'lightgray',
    borderWidth: 1,
    backgroundColor: '#fff',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    shadowOpacity: 0.4,
  },
  userName: {
    height: hp('5%'),
    width: wp('70%'),
    fontSize: hp('2.0%'),
  },
  PasswordInput: {
    width: wp('8%'),
    justifyContent: 'center',
  },
  viewPassword: {
    height: hp('5%'),
    width: wp('70%'),
    borderColor: 'grey',
    paddingHorizontal: '3%',
    margin: '5%',
    borderWidth: 1,
    justifyContent: 'space-between',
    borderColor: 'lightgray',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#fff',
  },
  textInputpassOnFocus: {
    margin: '5%',
    height: hp('5%'),
    width: wp('70%'),
    paddingHorizontal: '3%',
    // elevation: 1,
    borderWidth: 1,
    borderRadius: 3,
    flexDirection: 'row',
    borderColor: '#BDDEFF',
    shadowColor: '#007ACC',
    justifyContent: 'space-between',
    backgroundColor: '#fff',

    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    shadowOpacity: 0.4,
  },

  textInputOnFocus: {
    margin: '5%',
    height: hp('5%'),
    width: wp('70%'),
    paddingHorizontal: '3%',
    borderColor: '#BDDEFF',
    backgroundColor: '#fff',
    shadowColor: '#007ACC',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    shadowOpacity: 0.4,
    borderWidth: 1,
    borderRadius: 3,
  },
  password: {
    height: hp('5%'),
    width: wp('50%'),
    fontSize: hp('2.0%'),
  },

  validateview: {
    height: '55%',
    width: '100%',
    backgroundColor: '#008BD0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 3,
  },
  buttonView: {
    height: hp('10%'),
    width: wp('70%'),
    justifyContent: 'center',
    alignItems: 'center',
    top: '6%',
    // zIndex: Platform.OS === 'ios' ? -8 : -8,
  },
  buttonText: {
    color: 'white',
  },
  underLineBtn: {
    backgroundColor: 'lightgrey',
    height: 0.5,
    width: wp('70%'),
    alignSelf: 'center',
    top: '6%',
  },
  input: {
    flexDirection: 'row',
    borderWidth: 1,
    fontSize: 15,
    // margin: 15,
    height: hp('5%'),
    width: wp('70%'),
  },
  image: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  eyeimg: {
    height: 20,
    width: 20,
  },
  scrollView: {
    backgroundColor: 'transparent',
  },
  logoImage: {
    height: hp('8%'),
    width: wp('100%'),
    resizeMode: 'contain',
  },
  dropdownContainer: {
    height: hp('5%'),
    width: '90%',
    top: '3%',
  },
  dropdownContainerStyle: {
    height: hp('6%'),
    width: '100%',
  },
  dropdownItemStyle: {
    height: hp('5%'),
    width: '100%',
    justifyContent: 'flex-start',
  },
  dropdownStyle: {
    backgroundColor: '#E0E0E0',
  },
  dropdownLabelStyle: {
    fontSize: hp('1.6%'),
    textAlign: 'left',
    color: '#000',
  },
});
