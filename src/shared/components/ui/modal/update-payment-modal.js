import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Keyboard,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import DropDownPicker from '../../../../containers/account/Dropdown';
import {apiService} from '../../../../services/api.service';
import {AppStorage} from '../../../../services/async-storage';
import ApiLoader from '../api-loader';

const UpdatePaymentModal = ({showModal, onClose, cardDetails, updateState}) => {
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('');
  const [statesList, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState(null);
  const [cvv, setCvv] = useState('');
  const [isLoading, setLoading] = useState(false);
  const [currentDate, setCurrentDate] = useState(null);
  const updateList = () => {
    updateState();
    clearState();
  };
  const clearState = () => {
    setFirstName('');
    setLastName('');
    setAddress('');
    setCity('');
    setState('');
    setZip('');
    setExpiryMonth('');
    setSelectedState(null);
    setCvv('');
    onClose();
  };

  const getExpiryDate = (expiry) => {
    if (expiry.length == 2 && expiryMonth.length == 1) {
      expiry += '/';
    } else if (expiry.length == 2 && expiryMonth.length == 3) {
      expiry = expiry.substring(0, expiry.length - 1);
    }

    setExpiryMonth(expiry);
  };

  useEffect(() => {
    const date = new Date();
    setCurrentDate(date);
    getStates();
  }, []);

  const getStates = () => {
    const data = {
      CategoryName: 'state',
      RecordDeleted: 'N',
    };

    apiService.post('GETGLOBALCODES', data).then(
      (response) => {
        console.log('global code response', response.data.GlobalCode);
        if (response.status == 200) {
          setLoading(false);
          response.data.GlobalCode.map((item) => {
            statesList.push({
              label: item.Description,
              value: item.Description,
            });
          });
        }
      },
      (error) => {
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
  const showExpiration = (expiryDate) => {
    if (expiryDate?.length >= 4) {
      let modifiedExpiry =
        expiryDate.substring(0, 2) +
        '/' +
        expiryDate.substring(2, expiryDate?.length);
      return modifiedExpiry;
    } else {
      return '';
    }
  };

  const submitDetails = async () => {
    let respo_storage = await AppStorage.getToken();

    console.log('expiry date', expiryMonth);
    const month = String(expiryMonth).slice(0, 2);
    const year = String(String(expiryMonth).slice(3, expiryMonth.length));
    const date = new Date('20' + year, month);
    console.log('date', date);
    console.log('state', selectedState);
    console.log('Zip', cvv);
    if (firstname === '') {
      alert('Please enter First name');
    } else if (lastname === '') {
      alert('Please enter Last name');
    } else if (address === '') {
      alert('Please enter Address');
    } else if (city === '') {
      alert('Please enter City');
    } else if (selectedState === null) {
      alert('Please select state');
    } else if (zip === '') {
      alert('Please enter ZIP code');
    } else if (expiryMonth === '') {
      alert('Please enter expiration date');
    } else if (date < currentDate) {
      alert('Please enter a present or future date');
    } else if (year.length > 2) {
      alert('Expiry year must be 2 digits');
    } else if (cvv === '') {
      alert('Please enter cvv');
    } else {
      const data = {
        ClientId: respo_storage.data.ClientId,
        CustomerVaultId: cardDetails.CustomerVaultId,
        cardtype: cardDetails.CardType,
        ccexp: expiryMonth.replace('/', ''),
        // ccexpyear: year,
        cvv: cvv,
        first_name: firstname,
        last_name: lastname,
        address: address,
        city: city,
        state: selectedState,
        zip: zip,
      };
      setLoading(true);
      console.log('data', data);
      apiService.post('UPDATEPAYMENTDETAILS', data).then(
        (response) => {
          console.log('update API response', response);
          if (response.status == 200) {
            setLoading(false);
            if (response.data.Success) {
              setCvv('');
              Alert.alert('Success!', response?.data?.Message, [
                {
                  text: 'Ok',
                  onPress: () => updateList(),
                },
              ]);
            } else {
              Alert.alert('Alert!', response?.data?.Message, [
                {
                  text: 'ok',
                  onPress: () => null,
                  style: 'cancel',
                },
              ]);
            }
          } else {
            setLoading(false);
          }
        },
        (error) => {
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
    }
  };
  // console.log("cardDetails",statesList)
  return (
    <Modal statusBarTranslucent={true} visible={showModal} transparent={true}>
      <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
      <View style={styles.mainContainer}>
        <View style={styles.innermodalContainer}>
          <View style={styles.titleContainer}>
            <Text style={styles.titleText}>Update Card Details</Text>
            <TouchableOpacity onPress={() => onClose()}>
              <Image
                source={require('../../../../assets/images/close.png')}
                style={styles.crossImage}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.formContainer}>
            <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
              <View style={styles.firstandlastnameContainer}>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    First Name
                  </Text>
                  <View style={styles.firstnameInputContainer}>
                    <TextInput
                      maxLength={30}
                      style={styles.firstnameInput}
                      onChangeText={(fname) => setFirstName(fname)}
                      //   value={"text"}
                    />
                  </View>
                </View>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    Last Name
                  </Text>
                  <View style={styles.lastnameInputContainer}>
                    <TextInput
                      style={styles.lastnameInput}
                      onChangeText={(lname) => setLastName(lname)}
                      //   value={"text"}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.addressmainContainer}>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    Address
                  </Text>
                  <View style={styles.addressInputContainer}>
                    <TextInput
                      style={styles.addressInput}
                      onChangeText={(address) => setAddress(address)}
                      //   value={"text"}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.stateContainer}>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    City
                  </Text>
                  <View style={styles.ZIPcodeInputContainer}>
                    <TextInput
                      style={styles.cityInput}
                      onChangeText={(city) => setCity(city)}
                      //   value={"text"}
                    />
                  </View>
                </View>
                <View>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    State
                  </Text>
                  <DropDownPicker
                    items={statesList}
                    placeholder={'Select State'}
                    arrowStyle={{height: hp('2%')}}
                    defaultValue={selectedState}
                    containerStyle={styles.dropdownContainer}
                    style={{
                      shadowColor: '#000000',
                      backgroundColor: '#fff',
                      borderRadius: 5,
                      borderColor: '#ccc',
                      borderWidth: 1,
                      height: hp('4.5%'),
                      borderTopStartRadius: 8,
                      borderTopEndRadius: 8,
                      borderBottomStartRadius: 8,
                      borderBottomEndRadius: 8,
                      // shadowOffset: {
                      //   width: 0,
                      //   height: 1,
                      // },
                      // shadowRadius: 2,
                      // shadowOpacity: 0.4,
                    }}
                    itemStyle={styles.dropDownItem}
                    onOpen={() => Keyboard.dismiss()}
                    onChangeItem={(item) => setSelectedState(item.value)}
                    dropDownStyle={{backgroundColor: '#FFFFFF'}}
                    searchableError={() => <Text>No record found</Text>}
                    dropDownMaxHeight={130}
                    labelStyle={styles.dropdownlabel}
                    listMode="SCROLLVIEW"
                    scrollViewProps={{nestedScrollEnabled: true}}
                  />
                </View>
              </View>
              {/* <View style={styles.stateContainer}>
                <View>
                  <Text style={{color: 'gray'}}>State</Text>
                  <DropDownPicker
                    items={statesList}
                    placeholder={'Select State'}
                    arrowStyle={{height: hp('2%')}}
                    defaultValue={selectedState}
                    containerStyle={styles.dropdownContainer}
                    style={{
                      shadowColor: '#000000',
                      backgroundColor: '#fff',
                      borderRadius: 5,
                      borderColor: 'grey',
                      borderWidth: 1,
                      height: hp('4.5%'),
                      // shadowOffset: {
                      //   width: 0,
                      //   height: 1,
                      // },
                      // shadowRadius: 2,
                      // shadowOpacity: 0.4,
                    }}
                    itemStyle={styles.dropDownItem}
                    onOpen={() => Keyboard.dismiss()}
                    onChangeItem={(item) => setSelectedState(item.value)}
                    dropDownStyle={{backgroundColor: '#E0E0E0'}}
                    searchableError={() => <Text>No record found</Text>}
                    dropDownMaxHeight={130}
                    labelStyle={styles.dropdownlabel}
                    listMode="SCROLLVIEW"
                    scrollViewProps={{nestedScrollEnabled: true}}
                  />
                </View>

                <View style={{alignItems: 'flex-start'}}>
                  <Text style={{color: 'gray'}}>ZIP</Text>
                  <View style={styles.ZIPcodeInputContainer}>
                    <TextInput
                      keyboardType="numeric"
                      style={styles.ZIPcodeInput}
                      onChangeText={(zip) => setZip(zip)}
                      //   value={"text"}
                    />
                  </View>
                </View>
              </View> */}
              {/* <View style={styles.firstandlastnameContainer}>
              <View style={{alignItems: 'flex-start'}}>
                  <Text style={{color: '#000000'}}>City</Text>
                  <View style={styles.cityInputContainer}>
                    <TextInput
                      style={styles.cityInput}
                      onChangeText={(city) => setCity(city)}
                      //   value={"text"}
                    />
                  </View>
                </View>
                <View>
                <Text style={{color: 'gray'}}>State</Text>
                 <DropDownPicker
                    items={statesList}
                    placeholder={'Select State'}
                    arrowStyle={{height: hp('2%')}}
                    defaultValue={selectedState}
                    containerStyle={styles.dropdownContainer}
                    style={{
                      shadowColor: '#000000',
                      backgroundColor: '#fff',
                      borderRadius: 5,
                      borderColor: 'grey',
                      borderWidth: 1,
                      height: hp('4.5%'),
                      // shadowOffset: {
                      //   width: 0,
                      //   height: 1,
                      // },
                      // shadowRadius: 2,
                      // shadowOpacity: 0.4,
                    }}
                    itemStyle={styles.dropDownItem}
                    onOpen={() => Keyboard.dismiss()}
                    onChangeItem={(item) => setSelectedState(item.value)}
                    dropDownStyle={{backgroundColor: '#E0E0E0'}}
                    searchableError={() => <Text>No record found</Text>}
                    dropDownMaxHeight={130}
                    labelStyle={styles.dropdownlabel}
                    listMode="SCROLLVIEW"
                    scrollViewProps={{nestedScrollEnabled: true}}
                  />
                </View>

                {/* <View>
                  <Text style={{color: '#000000'}}>State</Text>
                
                  <DropDownPicker
                    items={statesList}
                    placeholder={'Select State'}
                    arrowStyle={{height: hp('2%')}}
                    defaultValue={selectedState}
                    containerStyle={styles.dropdownContainer}
                    style={{
                      // shadowColor: '#000000',
                      // backgroundColor: '#fff',
                     borderColor:'#ffffff',
                      
                      width:wp('36%'),
                      borderTopLeftRadius: 10,
                      borderTopRightRadius: 10,
                      borderBottomLeftRadius: 10,
                      borderBottomRightRadius: 10,
                      borderColor: '#ccc',
                      borderWidth: 1.2
                      // shadowOffset: {
                      //   width: 0,
                      //   height: 1,
                      // },
                      // shadowRadius: 2,
                      // shadowOpacity: 0.4,
                    }}
                    itemStyle={styles.dropDownItem}
                    onOpen={() => Keyboard.dismiss()}
                    onChangeItem={(item) => setSelectedState(item.value)}
                    dropDownStyle={{}}
                    searchableError={() => <Text>No record found</Text>}
                 
                    labelStyle={styles.dropdownlabel}
                    listMode="SCROLLVIEW"
                    scrollViewProps={{nestedScrollEnabled: true}}
                  />
                </View> */}

              {/* </View> */}
              {/* <View style={styles.citymainContainer}>
                <View style={{alignItems: 'flex-start'}}>
                  <Text style={{color: '#000000'}}>City</Text>
                  <View style={styles.cityInputContainer}>
                    <TextInput
                      style={styles.cityInput}
                      onChangeText={(city) => setCity(city)}
                      //   value={"text"}
                    />
                  </View>
                </View>
              </View> */}

              {/* <View style={styles.stateContainer}> */}
              {/* <View>
                  <Text style={{color: '#000000'}}>State</Text>
                  <DropDownPicker
                    items={statesList}
                    placeholder={'Select State'}
                    arrowStyle={{height: hp('2%')}}
                    defaultValue={selectedState}
                    containerStyle={styles.dropdownContainer}
                    style={{
                      shadowColor: '#000000',
                      backgroundColor: '#fff',
                      borderRadius: 8,
                      borderColor: '#ccc',
                      borderWidth: 1,
                      height: hp('4.5%'),
                      // shadowOffset: {
                      //   width: 0,
                      //   height: 1,
                      // },
                      // shadowRadius: 2,
                      // shadowOpacity: 0.4,
                    }}
                    itemStyle={styles.dropDownItem}
                    onOpen={() => Keyboard.dismiss()}
                    onChangeItem={(item) => setSelectedState(item.value)}
                    dropDownStyle={{backgroundColor: '#E0E0E0'}}
                    searchableError={() => <Text>No record found</Text>}
                    dropDownMaxHeight={130}
                    labelStyle={styles.dropdownlabel}
                    listMode="SCROLLVIEW"
                    scrollViewProps={{nestedScrollEnabled: true}}
                  />
                </View> */}

              {/* <View style={{alignItems: 'flex-start'}}>
                  <Text style={{color: '#000000'}}>ZIP</Text>
                  <View style={styles.ZIPcodeInputContainer}>
                    <TextInput
                      keyboardType="numeric"
                      style={styles.ZIPcodeInput}
                      onChangeText={(zip) => setZip(zip)}
                      //   value={"text"}
                    />
                  </View>
                </View>
              </View> */}
              <View style={styles.addressmainContainer}>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    ZIP Code
                  </Text>
                  <View style={styles.addressInputContainer}>
                    <TextInput
                      keyboardType="numeric"
                      style={styles.addressInput}
                      onChangeText={(zip) => setZip(zip)}
                      //   value={"text"}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.cardnomainContainer}>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    Card Number
                  </Text>
                  <View style={styles.cardnoInputContainer}>
                    <TextInput
                      editable={false}
                      style={styles.cardnoInput}
                      textAlign={'center'}
                      value={'**** **** **** ' + cardDetails.CardNumber}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.expirationAndCvvContainer}>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    Expiration Date
                  </Text>
                  <View style={styles.expirationInputContainer}>
                    <TextInput
                      placeholder={'' + showExpiration(cardDetails.CcExp)}
                      placeholderTextColor={'gray'}
                      value={expiryMonth}
                      style={styles.expiryInput}
                      onChangeText={(expiry) => getExpiryDate(expiry)}
                      //   value={"text"}
                    />
                  </View>
                </View>
                <View style={{alignItems: 'flex-start'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: 'times new roman',
                      fontSize: hp('1.8%'),
                    }}>
                    CVV
                  </Text>
                  <View style={styles.cvvInputContainer}>
                    <TextInput
                      keyboardType="numeric"
                      style={styles.cvvStyle}
                      value={cvv}
                      maxLength={4}
                      onChangeText={(cvv) => setCvv(cvv)}
                      //   value={"text"}
                    />
                  </View>
                </View>
              </View>

              <View style={styles.submitBtnView}>
                <TouchableOpacity
                  style={styles.submitbtnContainer}
                  onPress={() => submitDetails()}>
                  <Text
                    style={{
                      color: 'white',
                      fontWeight: 'bold',
                    }}>
                    Submit
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>

          <View style={styles.footerContainer}>
            <TouchableOpacity
              style={styles.closebtnContainer}
              onPress={() => clearState()}>
              <Text style={{fontSize: hp('2%'), color: '#FFFFFF'}}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default UpdatePaymentModal;
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innermodalContainer: {
    height: hp('80%'),
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  formContainer: {
    height: hp('60.5%'),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  crossImage: {
    height: hp('5%'),
    width: wp('4%'),
    resizeMode: 'contain',
    marginRight: '6%',
  },
  titleText: {
    fontSize: hp('2.6%'),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  titleContainer: {
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '5%',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  firstandlastnameContainer: {
    flexDirection: 'row',
    shadowColor: '#007ACC',
    flexDirection: 'row',
    width: wp('75%'),
    justifyContent: 'space-between',
    marginTop: hp('1%'),
    alignItems: 'center',
    paddingTop: hp('1%'),
  },
  firstnameInputContainer: {
    height: hp('4.5%'),
    borderRadius: 8,
    width: wp('36%'),
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: '#fff',
  },

  firstnameInput: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    height: hp('4.5%'),
    width: wp('30%'),
    textAlignVertical: 'bottom',
  },
  lastnameInputContainer: {
    height: hp('4.5%'),
    borderRadius: 8,
    width: wp('36%'),
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,
    justifyContent: 'space-between',
    // borderColor: 'lightgray',
    // shadowColor: '#000000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowRadius: 2,
    // shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#fff',
  },
  lastnameInput: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('30%'),
    height: hp('4.5%'),
  },
  addressmainContainer: {
    flexDirection: 'row',
    shadowColor: '#007ACC',
    flexDirection: 'row',
    width: wp('75%'),
    zIndex: Platform.OS === 'ios' ? -8 : -8,
    justifyContent: 'space-between',
    marginTop: hp('1%'),
  },
  addressInputContainer: {
    height: hp('4.5%'),

    width: wp('75%'),
    borderRadius: 8,
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,
    justifyContent: 'space-between',
    // borderColor: 'lightgray',
    // shadowColor: '#000000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowRadius: 2,
    // shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  addressInput: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('70%'),
    height: hp('4.5%'),
  },
  citymainContainer: {
    flexDirection: 'row',
    shadowColor: '#007ACC',
    flexDirection: 'row',
    width: wp('75%'),
    justifyContent: 'space-between',
    marginTop: hp('2%'),
  },
  cityInputContainer: {
    height: hp('4.5%'),
    borderRadius: 8,
    width: wp('36%'),
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,
    justifyContent: 'space-between',
    // borderColor: 'lightgray',
    // shadowColor: '#000000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowRadius: 2,
    // shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  cityInput: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('70%'),
    height: hp('4.5%'),
  },
  stateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('1%'),
    alignItems: 'center',
  },
  dropdownlabel: {
    fontSize: hp('1.6%'),
    textAlign: 'left',
    color: '#000',
    fontFamily: 'times new roman',
  },
  dropdownContainer: {
    height: hp('5%'),
    width: wp('36%'),
    padding: 0,
    marginTop: hp('0.5%'),
  },
  dropDownItem: {
    height: hp('4%'),
    justifyContent: 'flex-start',
  },
  ZIPcodeInputContainer: {
    height: hp('5%'),
    borderRadius: 8,
    width: wp('36%'),
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: '#fff',
  },
  ZIPcodeInput: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('30%'),
    height: hp('4.5%'),
  },
  cardnomainContainer: {
    flexDirection: 'row',
    shadowColor: '#007ACC',
    flexDirection: 'row',
    width: wp('75%'),
    justifyContent: 'space-between',
    marginTop: hp('1%'),
    zIndex: Platform.OS === 'ios' ? -8 : -8,
  },
  cardnoInputContainer: {
    height: hp('4.5%'),
    borderRadius: 8,
    width: wp('75%'),
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,
    justifyContent: 'space-between',
    // borderColor: 'lightgray',
    // shadowColor: '#000000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowRadius: 2,
    // shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  cardnoInput: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('35%'),
    height: hp('5.6%'),
    paddingLeft: wp('2%'),
    color: 'gray',
  },
  expirationAndCvvContainer: {
    flexDirection: 'row',
    shadowColor: '#007ACC',
    flexDirection: 'row',
    width: wp('75%'),
    justifyContent: 'space-between',
    marginTop: hp('1%'),
    zIndex: Platform.OS === 'ios' ? -8 : -8,
  },
  expirationInputContainer: {
    height: hp('4.5%'),
    borderRadius: 5,
    borderRadius: 8,
    width: wp('36%'),
    borderColor: '#ccc',
    borderWidth: 1.2,
    marginTop: hp('0.5%'),
    justifyContent: 'space-between',
    // borderColor: 'lightgray',
    // shadowColor: '#000000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowRadius: 2,
    // shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  expiryInput: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('18%'),
    height: hp('5.6%'),
    justifyContent: 'center',
  },
  cvvStyle: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('18%'),
    height: hp('5.6%'),
  },
  cvvInputContainer: {
    height: hp('4.5%'),
    borderRadius: 8,
    width: wp('36%'),
    borderColor: '#ccc',
    borderWidth: 1,
    marginTop: hp('0.5%'),
    borderWidth: 1,
    justifyContent: 'space-between',
    // borderColor: 'lightgray',
    // shadowColor: '#000000',
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowRadius: 2,
    // shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  submitBtnView: {
    height: hp('10%'),

    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',

    zIndex: Platform.OS === 'ios' ? -8 : -8,
    marginBottom: hp('10%'),
  },
  submitbtnContainer: {
    height: hp('6%'),
    width: wp('75%'),
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    marginTop: hp('3%'),
  },
  closebtnContainer: {
    height: '52%',
    width: '20%',
    backgroundColor: '#6C757D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '4%',
    borderRadius: 6,
  },
  footerContainer: {
    height: hp('9.5%'),
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTopWidth: 0.3,
    borderTopColor: '#D6D6D6',
  },
});
