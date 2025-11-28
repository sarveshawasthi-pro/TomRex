import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Modal,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import RadioForm from 'react-native-simple-radio-button';

const VehicleModal = ({
  showDropdownModal,
  onClose,
  vehicleData,
  selectedDropdownValue,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = vehicleData.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <Modal visible={showDropdownModal} transparent={true}>
      <View style={vehichleStyles.main}>
        <View style={vehichleStyles.optionView}>
          <View style={vehichleStyles.optionView2}>
            <Text style={vehichleStyles.optiontext}>Select an Option</Text>
            <TouchableOpacity onPress={onClose}>
              <Image
                source={require('../../../../assets/images/close.png')}
                style={vehichleStyles.closeImage}
              />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View style={vehichleStyles.searchContainer}>
            <TextInput
              placeholder="Search Destination"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={vehichleStyles.searchInput}
              placeholderTextColor="#999"
            />
          </View>

          <ScrollView contentContainerStyle={vehichleStyles.container}>
            <RadioForm
              radio_props={filteredData}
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

          <View style={vehichleStyles.chooseView}>
            <TouchableOpacity
              style={vehichleStyles.chooseSubview}
              onPress={onClose}>
              <Text style={vehichleStyles.choosetext}>Choose</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default VehicleModal;

const vehichleStyles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionView: {
    height: hp('70%'),
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  optionView2: {
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '5%',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  optiontext: {
    fontSize: hp('2.6%'),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  closeImage: {
    height: hp('5%'),
    width: wp('4%'),
    resizeMode: 'contain',
    marginRight: '6%',
  },
  searchContainer: {
    paddingHorizontal: '5%',
    paddingVertical: hp('1.5%'),
    backgroundColor: '#F5F5F5',
    borderBottomWidth: 1,
    borderBottomColor: '#D6D6D6',
  },
  searchInput: {
    height: hp('5.5%'),
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    fontSize: hp('2%'),
    borderWidth: 1,
    borderColor: '#D6D6D6',
  },
  container: {
    flexGrow: 1,
    paddingLeft: '5%',
    paddingRight: '3%',
    paddingVertical: '2%',
  },
  chooseView: {
    height: hp('9%'),
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTopWidth: 0.3,
    borderTopColor: '#D6D6D6',
  },
  chooseSubview: {
    height: '52%',
    width: '20%',
    backgroundColor: '#6C757D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '7%',
    borderRadius: 6,
  },
  choosetext: {
    fontSize: hp('2%'),
    color: '#FFFFFF',
  },
});
