import {StyleSheet, Dimensions} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  viewHeader: {
    height: hp('8%'),
    width: '100%',
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container2: {
    height: '92%',
    width: '100%',
    paddingLeft: '2.5%',
    paddingTop: '1%',
  },
  innerContainer2: {
    flexDirection: 'row',
    marginRight: '1%',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: '1%',
  },
  viewMainStepper: {
    width: '94%',
  },
  innerStepMainView: {
    height: 'auto',
  },
  textStepQues: {
    fontWeight: 'bold',
  },
  touchableDropdownField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4.5%'),
    width: '97%',
    marginTop: '1%',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
  },
  textDropdownField: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  fieldArrowIcon: {
    height: hp('4.5%'),
    width: wp('7%'),
    resizeMode: 'contain',
  },
  viewDateTimeMain: {
    height: 'auto',
    backgroundColor: '#fff',
  },
  touchableDateTimeField: {
    height: hp('4%'),
    width: '97%',
    justifyContent: 'center',
    marginTop: '3%',
    borderColor: '#000',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  textDateTimeField: {fontSize: hp('1.8%'), paddingLeft: '5%'},
  viewCrossIconDestiny: {
    width: '20%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  crossIcon: {
    height: hp('4.2%'),
    width: wp('5.5%'),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});
