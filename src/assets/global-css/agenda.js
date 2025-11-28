import { StyleSheet, Dimensions } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

let dwidth = Dimensions.get('window').width;
let dheight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#E0E0E0',
  },
  viewHeader: {
    height: '8%',
    width: '100%',
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FFFFFF',
    paddingVertical: '2%',
    paddingHorizontal: '1%',
  },
  linearGradMainView: {
    height: '25%',
    width: '100%',
    borderRadius: 5,
  },
  linearGradView: {
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  startEndDateMainView: {
    height: '60%',
    width: '100%',
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
  },
  DateMainView: {
    height: '70%',
    width: '50%',
    flexDirection: 'column',
    backgroundColor: 'transparent',
  },
  textDate: {
    color: '#FFFFFF',
    fontSize: hp('2.1%'),
  },

  dateImage: {
    height: hp('5%'),
    width: wp('5%'),
    resizeMode: 'contain',
  },
  viewStartDate: {
    height: '40%',
    width: '90%',
    backgroundColor: 'transparent',
    marginLeft: '9%',
  },
  touchableStartDatePicker: {
    height: '58%',
    width: '90%',
    backgroundColor: 'transparent',
    marginLeft: '9%',
    flexDirection: 'row',
    paddingLeft: hp('1%'),
    borderBottomWidth: 2,
    borderBottomColor: '#FFFFFF',
  },
  selectedDate: {
    alignSelf: 'center',
    marginLeft: wp('3%'),
    color: '#FFFFFF',
  },
  viewEnd: {
    height: '40%',
    width: '85%',
    backgroundColor: 'transparent',
    marginLeft: '5%',
  },
  viewEndDate: {
    height: '40%',
    width: '85%',
    backgroundColor: 'transparent',
    marginLeft: '5%',
  },
  touchableEndDatePicker: {
    height: '58%',
    width: '85%',
    backgroundColor: 'transparent',
    marginLeft: '5%',
    flexDirection: 'row',
    paddingLeft: hp('1%'),
    borderBottomWidth: 2,
    borderBottomColor: '#FFFFFF',
  },
  viewDropdownFil: {
    height: '40%',
    width: '100%',
    flexDirection: 'row',
  },
  dropdownContainerSty: {
    height: '68%',
    width: '55%',
    marginTop: '3%',
    marginHorizontal: '4%',
  },
  dropdownSty: {
    backgroundColor: '#E0E0E0',
  },
  dropdownItemStyle: {
    justifyContent: 'flex-start',
  },
  dropdownLabelSty: {
    fontSize: hp('1.6%'),
    textAlign: 'left',
    color: '#000',
  },
  TouchableFilterBtn: {
    height: '67%',
    width: '30%',
    backgroundColor: '#fff',
    marginTop: '3%',
    borderRadius: 5,
    marginLeft: '2%',
  },
  textFilterBtn: {
    textAlign: 'center',
    height: '100%',
    paddingTop: '12%',
    fontSize: hp('1.6%'),
  },
  viewFlatList: {
    flex: 1,
    width: '100%',
    zIndex: -5,
    position: 'relative',
    backgroundColor: 'gray',
  },
  flatListSty: {
    marginTop: '2%',
    backgroundColor: 'green',
  },
  viewCardTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: '2%',
  },
  textCardTitle: {
    fontWeight: 'bold',
  },
  viewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    height: hp('3.7%'),
    width: wp('3.7%'),
    resizeMode: 'contain',
    marginRight: '5%',
  },
  viewLeaveType: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-start',
  },
  touchableActionIcon: {
    width: '40%',
  },
  linearGradientAddIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '3%',
    right: '5%',
    borderRadius: Math.round(dwidth + dheight) / 2,
    width: dwidth * 0.15,
    height: dwidth * 0.15,
  },
  touchableAddIcon: { alignItems: 'center' },
  addIconImg: {
    height: hp('5%'),
    width: wp('5%'),
    resizeMode: 'contain',
  },
  cardTitle: { width: '40%' },
  cardTitleDetails: { width: '46%' },
});
