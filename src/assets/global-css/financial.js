import {StyleSheet, Platform} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {isIphoneX} from '../global-css/is-iphone-x';
export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    // backgroundColor: 'red',
  },
  innerMainView: {
    backgroundColor: '#fff',
    margin: '2.5%',
  },
  accountsView: {
    paddingLeft: '6%',
    justifyContent: 'center',
    height: hp('6%'),
  },
  accountsText: {
    color: '#212121',
    fontSize: hp('2.7%'),
  },
  viewSerachBar: {
    height: hp('11%'),
    width: '100%',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  serachBarStyle: {
    height: hp('6%'),
    width: '88%',
    backgroundColor: '#FFFFFF',
    borderColor: 'gray',
    borderBottomWidth: 2,
    borderBottomColor: 'lightgray',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.02,
    shadowRadius: 4.65,
    elevation: 6,
  },
  innerContainer: {
    flex: 1,
    margin: '2%',
    backgroundColor: '#fff',
  },
  // flatListContainer: {
  //     backgroundColor: '#fff',
  // },
  listItemContainer: {
    alignItems: 'center',
    marginBottom: '3%',
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewAccountType: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: '2%',
  },
  textAccountType: {
    width: '50%',
  },
  transactionDate: {
    width: '55%',
  },
  transactionDateTitle: {
    width: '45%',
  },
  emptyDataView: {
    width: '100%',
    height: Platform.OS ? hp('58%') : hp('100%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  listItemText: {
    fontSize: hp('2%'),
    paddingVertical: hp('2%'),
  },

  // -----HelpFulLinks-----
  openURLSty: {
    color: '#78B8FC',
    width: '100%',
    fontWeight: 'bold',
  },
  mainContainerTabLayout: {
    flex: 1,
  },

  viewHeader: {
    height: hp('8%'),
    width: '100%',
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },

  listHeaderStyle: {
    flexDirection: 'row',
    backgroundColor: '#4F656C',
    height: hp('7%'),
    width: wp('90%'),
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectTextContainer: {
    alignItems: 'center',
    width: wp('45%'),
  },
  selectTextStyle: {
    color: '#FFFFFF',
    fontSize: hp('2%'),
  },

  column2ContainerView: {
    backgroundColor: '#FFFFFF',
    width: wp('50%'),
    alignItems: 'center',
  },
  column3ContainerStyle: {
    backgroundColor: '#FFFFFF',
    width: wp('50%'),
    alignItems: 'center',
    alignItems: 'flex-end',
    paddingRight: wp('15%'),
  },

  //Reminder-Style
  viewActionType: {
    flexDirection: 'row',
    margin: '2%',
  },
  textActionType: {
    width: '43%',
    alignSelf: 'center',
  },
  viewCheckBox: {
    width: '30%',
    backgroundColor: 'transparent',
  },
  checboxContainerSty: {
    height: hp('5%'),
    width: wp('9%'),
    justifyContent: 'center',
    marginRight: '3%',
    marginTop: '4%',
  },
  checboxIcon: {
    height: hp('3%'),
    width: wp('4%'),
    resizeMode: 'contain',
  },
  innerResLiberContainer: {
    marginTop: '5%',
    width: '92%',
    height: hp('60%'),
    backgroundColor: '#FFFFFF',
    paddingVertical: '2%',
  },
});
