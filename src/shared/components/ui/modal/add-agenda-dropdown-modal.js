import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import RadioForm from 'react-native-simple-radio-button';

const DropDownModal = ({
  showDropdownModal,
  onClose,
  agendaData,
  selectedDropdownValue,
}) => {
  return (
    <Modal visible={showDropdownModal} transparent={true}>
      <View style={dropStyles.main}>
        <View style={dropStyles.main1}>
          <View style={dropStyles.selectView}>
            <Text style={dropStyles.selectText}>Select an Option</Text>
            <TouchableOpacity onPress={() => onClose()}>
              <Image
                source={require('../../../../assets/images/close.png')}
                style={dropStyles.closeImage}
              />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={dropStyles.radioStyle}>
            <RadioForm
              radio_props={agendaData}
              initial={-1}
              formHorizontal={false}
              labelHorizontal={true}
              buttonColor={'#D6D6D6'}
              labelColor={'#424242'}
              animation={false}
              buttonSize={7.5}
              labelStyle={{fontSize: hp('1.9%')}}
              onPress={selectedDropdownValue}
              radioStyle={{marginVertical: hp('1.5%')}}
              wrapStyle={{marginVertical: hp('9%')}}
            />
          </ScrollView>
          <View style={dropStyles.closeView}>
            <TouchableOpacity
              style={dropStyles.closeView2}
              onPress={() => onClose()}>
              <Text style={dropStyles.chooseText}>Choose</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DropDownModal;

const dropStyles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  main1: {
    height: hp('70%'),
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  selectText: {
    fontSize: hp('2.6%'),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  selectView: {
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '5%',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  closeImage: {
    height: hp('5%'),
    width: wp('4%'),
    resizeMode: 'contain',
    marginRight: '6%',
  },
  radioStyle: {
    flexGrow: 1,
    paddingLeft: '5%',
    paddingRight: '3%',
    paddingVertical: '2%',
  },
  closeView: {
    height: hp('9%'),
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTopWidth: 0.3,
    borderTopColor: '#D6D6D6',
  },
  closeView2: {
    height: '52%',
    width: '25%',
    backgroundColor: '#6C757D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '7%',
    borderRadius: 6,
  },
  chooseText: {
    fontSize: hp('2%'),
    color: '#FFFFFF',
  },
});
