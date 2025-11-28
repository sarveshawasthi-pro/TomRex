import React, {useEffect, useRef, useState} from 'react';
import {
  Text,
  View,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import {StepperContainer, StepView} from '@material.ui/react-native-stepper';
import {styles} from '../../../assets/global-css/add-agenda';
import Header from '../../../shared/components/ui/header';
import DropDownModal from '../../../shared/components/ui/modal/add-agenda-dropdown-modal';
import ApiLoader from '../../../shared/components/ui/api-loader';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AddPaymentModal from '../../../shared/components/ui/modal/add-payment-modal';
import {AppStorage} from '../../../services/async-storage';
import {WebView} from 'react-native-webview';
import Cards from './cards';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {apiService} from '../../../services/api.service';
import {ReactNativeNumberFormat} from '../../../shared/components/functional/currency-formatter';
// import {Images} from '../../../assets/Images';

const MakePayment = ({navigation}) => {
  const [enrollmentDetails, setEnrollmentDetails] = useState([]);
  const [paymentAmountTotal, setPaymentAmount] = useState(0);
  const [paymentAmountDetail, setpaymentAmountDetail] = useState([]);
  const [paymentMethods, setpaymentMethods] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdownModal, setDropDownModal] = useState(false);
  const [selectedPaymentMethod, setSelectPaymentMethod] = useState('');
  const [showAddPaymentModal, setAddPaymentModal] = useState(false);
  const [dropdownList, setDropDownList] = useState([]);
  const [showAddCard, setShowAddCard] = useState(false);
  const [totalbalnce, setTotalBalance] = useState(0);
  const [enrollementBalance, setEnrollmentBalance] = useState([]);
  const [customerVaultId, setcustomerVaultId] = useState(0);
  const [transactiondetail, setTransactionDetail] = useState([]);
  const [paymentResponse, setPaymentResponse] = useState([]);
  const [clientId, setclientId] = useState(0);
  const [paymentAmounts, setPaymentAmounts] = useState([]);
  const [amountRecived, setAmountReceived] = useState(false);
  const [enrollmentAmounts, setEnrollmentAmounts] = useState([]);
  const setInitialValue = enrollmentDetails => {
    const arr = [];
    for (let i = 0; i < enrollmentDetails?.length; i++) {
      if (enrollmentDetails[i]?.Services?.length) {
        for (let j = 0; j < enrollmentDetails[i]?.Services?.length; j++) {
          if (enrollmentDetails[i]?.Services[j]?.Balance > 0) {
            arr.push({
              ...enrollmentDetails[i]?.Services[j],
              amount: enrollmentDetails[i]?.Services[j]?.Balance,
            });
          } else {
            arr.push({
              ...enrollmentDetails[i]?.Services[j],
              amount: 0,
            });
          }
        }
      } else {
        if (enrollmentDetails[i]?.Balance > 0) {
          arr.push({
            ...enrollmentDetails[i],
            amount: enrollmentDetails[i]?.Balance,
          });
        } else {
          arr.push({
            ...enrollmentDetails[i],
            amount: 0,
          });
        }
      }
    }

    setpaymentAmountDetail(prevPaymentDetails => {
      return [...arr];
    });
  };

  const getdata = arr => {
    let sum = 0;
    arr.reduce(function (a, b) {
      sum += parseFloat(b.amount ? b.amount : 0);
    }, {});
    return sum;
  };

  const getBalance = arr => {
    let sum = 0;
    arr.reduce(function (a, b) {
      if (b.Services.length === 0) {
        sum += b.Balance;
      } else {
        b.Services.map(item => {
          sum += item.Balance;
        });
      }
    }, {});
    return sum;
  };
  const updatePaymentAmount = (amount, item, type, index) => {
    console.log('update Payment', item, index, type);
    if (amount < 0) {
      alert('Negative amount is not allowed');
    } else {
      if (type === 'Service') {
        setpaymentAmountDetail(prevPaymentDetails => {
          console.log('previousPaymentAmount', prevPaymentDetails);
          if (
            prevPaymentDetails?.some(
              ele =>
                ele?.ClientProgramServiceId === item?.ClientProgramServiceId &&
                ele?.ClientProgramEnrollmentId ===
                  item?.ClientProgramEnrollmentId,
            )
          ) {
            // const data = prevPaymentDetails?.filter(
            //   (data) =>
            //     data?.ClientProgramServiceId !== item?.ClientProgramServiceId && data?.ClientProgramEnrollmentId !== item.ClientProgramEnrollmentId,
            // );
            //  const filteredData = paymentAmountDetail?.filter((data)=>data?.ClientProgramServiceId !== item?.ClientProgramServiceId);
            //  const data = filteredData.filter((itemData)=>data?.ClientProgramEnrollmentId !==item.ClientProgramEnrollmentId)
            // console.log("data",data);
            let data = [];
            for (let i = 0; i < prevPaymentDetails?.length; i++) {
              if (
                prevPaymentDetails[i]?.ClientProgramEnrollmentId !==
                  item.ClientProgramEnrollmentId &&
                prevPaymentDetails[i]?.ClientProgramServiceId !==
                  item?.ClientProgramServiceId
              ) {
                data.push(prevPaymentDetails[i]);
              }
              if (
                prevPaymentDetails[i]?.ClientProgramEnrollmentId !==
                  item.ClientProgramEnrollmentId &&
                prevPaymentDetails[i]?.ClientProgramServiceId ===
                  item?.ClientProgramServiceId
              ) {
                data.push(prevPaymentDetails[i]);
              }
              if (
                prevPaymentDetails[i]?.ClientProgramEnrollmentId ===
                  item.ClientProgramEnrollmentId &&
                prevPaymentDetails[i]?.ClientProgramServiceId !==
                  item?.ClientProgramServiceId
              ) {
                data.push(prevPaymentDetails[i]);
              }
            }

            console.log('data', data);
            return [
              ...data,
              {
                ...item,
                amount: amount,
              },
            ];
          }

          return [
            ...prevPaymentDetails,
            {
              ...item,
              amount: amount,
            },
          ];
        });
      } else {
        setpaymentAmountDetail(prevPaymentDetails => {
          if (
            prevPaymentDetails?.some(
              ele =>
                ele?.ClientProgramEnrollmentId ===
                item?.ClientProgramEnrollmentId,
            )
          ) {
            const data = prevPaymentDetails?.filter(
              data =>
                data?.ClientProgramEnrollmentId !==
                item?.ClientProgramEnrollmentId,
            );

            return [
              ...data,
              {
                ...item,
                amount: amount,
              },
            ];
          }

          return [
            ...prevPaymentDetails,
            {
              ...item,
              amount: amount,
            },
          ];
        });
      }
    }

    getTransactionDetail();
  };

  const getTransactionDetail = () => {
    console.log('paymentAmountDetail', paymentAmountDetail);
    const arr = [];
    if (paymentAmountDetail.length > 0) {
      paymentAmountDetail.map(item => {
        if (item.amount && item.amount > 0) {
          setAmountReceived(true);
          arr.push({
            ClientProgramEnrollmentId: item.ClientProgramEnrollmentId,
            ClientProgramServiceId: item.ClientProgramServiceId,
            TransactionAmount: parseFloat(item.amount),
          });
        } else {
          setAmountReceived(false);
        }
      });
    }
    setTransactionDetail(arr);
  };

  const showCardNumber = cardNum => {
    let length = cardNum?.toString().length;
    if (length === 4) {
      return cardNum;
    } else if (length === 3) {
      return '0' + cardNum?.toString();
    } else if (length === 2) {
      return '00' + cardNum?.toString();
    } else if (length === 1) {
      return '000' + cardNum?.toString();
    } else if (length === 0) {
      return '0000' + cardNum?.toString();
    }
  };

  const showPaymentMethods = () => {
    paymentMethods.map(item => {
      var newlabel = item.CardType.toUpperCase();
      dropdownList.push({
        label:
          item.CardType.toUpperCase() +
          ' ( **** **** **** ' +
          showCardNumber(item.CardNumber) +
          ')',

        value: item,
      });
    });
    setDropDownModal(true);
  };
  function onMessage(data) {
    alert(data.nativeEvent.data);
  }

  const findSubString = value => {
    const myArr = value.match('Duplicate transaction REFID');
    if (myArr != null) {
      return myArr.length;
    } else {
      return 0;
    }
  };
  const makePayment = async () => {
    setPaymentResponse([]);
    let respo_storage = await AppStorage.getToken();
    let firstName = respo_storage.data.FirstName;
    let lastname = respo_storage.data.LastName;
    const data = {
      ClientId: respo_storage.data.ClientId,

      payment: 'creditcard',
      type: 'sale',
      amount: Number(getdata(paymentAmountDetail).toFixed(2)),
      customer_vault_id: customerVaultId,
      transactionDetails: JSON.stringify(transactiondetail),
      clientName: firstName + lastname,
    };
    console.log('params', data);
    setIsLoading(true);
    apiService.post('MAKEPAYMENT', data).then(
      response => {
        console.log('make payment API response', response);
        if (response) {
          if (response.status == 200) {
            if (response.data.Success) {
              setIsLoading(false);
              //       if(response.data.responsetext.match(/(^|\W)Duplicate transaction REFID($|\W)/)) {

              //       console.log("Word match")
              // }else {

              //   console.log("Word does not match")
              // }
              // findSubString(response.data.responsetext)
              setPaymentResponse(response.data);
            } else {
              // const myArr = response.data.responsetext.match("Duplicate transaction REFID");
              // console.log("My Array",myArr)
              // findSubString(response.data.responsetext)
              setIsLoading(false);
              setPaymentResponse(response.data);
            }
          } else {
            setIsLoading(false);
          }
        } else {
          console.log('no response');
        }
      },
      error => {
        setIsLoading(false);
        alert(error);

        if (error) {
          setIsLoading(false);
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => navigation.navigate('Login'),
              },
            ]);
          } else {
            setIsLoading(false);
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

  const getEnrollmentAmounts = () => {
    setEnrollmentAmounts([]);
    console.log('payment amount detail', paymentAmountDetail);
    function groupBy(key) {
      return paymentAmountDetail.reduce((acc, obj) => {
        const property = obj[key];
        acc[property] = acc[property] || [];
        acc[property].push(obj);
        return acc;
      }, {});
    }
    var grouped = groupBy('ClientProgramEnrollmentId');
    console.log('grouped', grouped);
    var data = [];
    for (var key in grouped) {
      const singleGroup = grouped[key];
      const firstElement = singleGroup[0];
      data.push({
        ClientProgramEnrollmentId: firstElement.ClientProgramEnrollmentId,
        Description: firstElement.Description,
        Services: singleGroup.filter(s => !!s.Service),
        amount: firstElement.amount,
      });
    }
    setEnrollmentAmounts(data);
  };
  const handleNext = step => {
    if (step == 1) {
      let amount = getdata(paymentAmountDetail).toFixed(2);

      console.log('payment amounts entered', amount);
      if (amount >= 5) {
        getTransactionDetail();
        getEnrollmentAmounts();
        return true;
      } else {
        alert('Please enter a payment of at least $5');
        return false;
      }
    } else if (step == 2) {
      console.log('enrollment amounts', enrollmentAmounts);
      if (selectedPaymentMethod === '') {
        alert('Please select a payment method');
        return false;
      } else {
        return true;
      }
    } else if (step == 3) {
      makePayment();
      if (paymentResponse != []) {
        return true;
      }
    } else if (step == 4) {
      navigation.goBack();
      // navigation.navigate('Accounts');
    }
  };

  const getPaymentBalances = async () => {
    let respo_storage = await AppStorage.getToken();
    const data = {
      ClientId: respo_storage.data.ClientId,
    };

    setIsLoading(true);
    apiService.post('GETPAYMENTBALANCES', data).then(
      response => {
        console.log('PAYMENT balances', response);

        if (response.status == 200) {
          if (response.data.Success) {
            setIsLoading(false);
            if (response.data.ClientPaymentBalances != null) {
              function groupBy(key) {
                return response.data.ClientPaymentBalances.reduce(
                  (acc, obj) => {
                    const property = obj[key];
                    acc[property] = acc[property] || [];
                    acc[property].push(obj);
                    return acc;
                  },
                  {},
                );
              }
              var grouped = groupBy('ClientProgramEnrollmentId');
              var data = [];
              for (var key in grouped) {
                const singleGroup = grouped[key];
                const firstElement = singleGroup[0];
                data.push({
                  ClientProgramEnrollmentId:
                    firstElement.ClientProgramEnrollmentId,
                  Description: firstElement.Description,
                  Balance: firstElement.Balance,
                  Services: singleGroup.filter(s => !!s.Service),
                });
              }

              setEnrollmentDetails(data);
              console.log('enrollmentDetails', data);
              //  getBalance(enrollmentDetails)
              setInitialValue(data);
            } else {
              Alert.alert('Alert!', 'No transaction details available', [
                {
                  text: 'OK',
                  onPress: () => navigation.navigate('Accounts'),
                },
              ]);
            }
          } else {
            setIsLoading(false);
            alert(response.data.Message);
          }
        }
      },
      error => {
        setIsLoading(false);
        if (error) {
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => navigation.navigate('Login'),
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
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    let respo_storage = await AppStorage.getToken();
    console.log('respo storage', respo_storage);
    console.log('respo storage', respo_storage.data.FirstName);
    console.log('respo storage', respo_storage.data.LastName);
    getPaymentMethods();
    getPaymentBalances();
  };

  const getPaymentMethods = async () => {
    let respo_storage = await AppStorage.getToken();

    let data = {
      ClientId: respo_storage.data.ClientId,
    };

    apiService.post('GETPAYMENTMETHODS', data).then(
      response => {
        if (response.status == 200) {
          if (response.data.ClientPaymentMethods != null) {
            setpaymentMethods(response.data.ClientPaymentMethods);
          } else {
            Alert.alert(
              'Alert!',
              'No cards saved. Please add a payment method in your wallet first.',
              [
                {
                  text: 'Ok',
                  onPress: () =>
                    navigation.navigate('Wallet', {
                      tabName: 'Cards',
                      component: Cards,
                    }),
                },
              ],
            );
          }
        }
      },
      error => {
        if (error) {
          setIsLoading(false);
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => navigation.navigate('Login'),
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

  const getInputValue = (serviceId, type, service) => {
    console.log('service', service);
    console.log('Payment amount detail', paymentAmountDetail);
    if (type === 'service') {
      let amount = 0;
      for (let i = 0; i < paymentAmountDetail?.length; i++) {
        if (
          paymentAmountDetail[i]?.ClientProgramServiceId === serviceId &&
          paymentAmountDetail[i]?.ClientProgramEnrollmentId ===
            service?.ClientProgramEnrollmentId
        ) {
          amount = paymentAmountDetail[i]?.amount;
          break;
        }
      }
      return amount;
    } else if (type === 'Enrollment') {
      let amount = 0;
      for (let i = 0; i < paymentAmountDetail?.length; i++) {
        if (paymentAmountDetail[i]?.ClientProgramEnrollmentId === serviceId) {
          amount = paymentAmountDetail[i]?.amount;
          break;
        }
      }
      return amount;
    }
  };
  const stepView1 = () => {
    return (
      <View style={{height: 'auto', width: wp('100%')}}>
        {/* <View
          style={styles2.step1TitleContainer}>
          <Text
            style={styles2.accountTitleText}>
            Account
          </Text>
          <Text
            style={styles2.balanceTitleText}>
            Balance
          </Text>
          <Text
            style={styles2.paymentTitleText}>
            Payment
          </Text>
        </View> */}
        {enrollmentDetails.map((item, index) => {
          return (
            <View style={{width: wp('86%'), backgroundColor: '#FFFFFF'}}>
              <View style={styles2.enrollmentContainer}>
                <View style={styles2.enrollmentTextContainer}>
                  <Text
                    style={{
                      width: wp('25%'),
                      paddingLeft: wp('2%'),
                      fontWeight: 'bold',
                    }}>
                    Enrollment :
                  </Text>
                  <Text style={styles2.enrollementText}>
                    {item.Description}
                  </Text>
                </View>
                {item?.Services?.length > 0 ? null : (
                  <View style={styles2.enrollmentbalanceContainer}>
                    <Text
                      style={{
                        fontSize: hp('1.8%'),
                        width: wp('23%'),
                        textAlign: 'left',
                        paddingLeft: wp('2%'),
                        color: '#000000',
                      }}>
                      Balance :
                    </Text>
                    <Text style={styles2.enrollmentbalanceText}>
                      {item.Balance >= 0 ? (
                        <ReactNativeNumberFormat value={item.Balance} />
                      ) : (
                        <Text>
                          (<ReactNativeNumberFormat value={item.Balance} />)
                        </Text>
                      )}
                    </Text>
                  </View>
                )}

                {!item?.Services?.length && (
                  <View style={styles2.enrollmentAmountInputContainer}>
                    <Text
                      style={{
                        fontSize: hp('1.8%'),
                        width: wp('23%'),
                        textAlign: 'left',
                        paddingLeft: wp('2%'),
                        color: '#000000',
                      }}>
                      Payment :
                    </Text>
                    <View
                      style={{
                        fontSize: hp('1.8%'),
                        width: wp('55%'),
                        textAlign: 'left',
                        color: 'grey',
                        borderColor: 'grey',
                      }}>
                      <TextInput
                        multiline={false}
                        mode="outlined"
                        numberOfLines={1}
                        style={styles2.enrollmentAmountInput}
                        value={`${getInputValue(
                          item?.ClientProgramEnrollmentId,
                          'Enrollment',
                        )}`}
                        keyboardType="numeric"
                        onChangeText={amount =>
                          updatePaymentAmount(amount, item, 'Enrollment', index)
                        }
                      />
                    </View>
                  </View>
                )}
              </View>
              {item?.Services?.length
                ? item?.Services.map(service => {
                    return (
                      <View style={styles2.serviceDetailContainer}>
                        {/* <Text>Services</Text> */}
                        <View style={styles2.serviceNameContainer}>
                          <Text
                            style={{
                              fontSize: hp('1.8%'),
                              width: wp('23%'),
                              textAlign: 'left',
                              paddingLeft: wp('2%'),
                              color: '#000000',
                            }}>
                            Service :
                          </Text>
                          <Text style={styles2.serviceNameText}>
                            {service.Service}
                          </Text>
                        </View>
                        <View style={styles2.serviceBalanceContainer}>
                          <Text
                            style={{
                              fontSize: hp('1.8%'),
                              width: wp('23%'),
                              textAlign: 'left',
                              paddingLeft: wp('2%'),
                              color: '#000000',
                            }}>
                            Balance :
                          </Text>
                          <Text
                            style={{
                              fontSize: hp('1.8%'),
                              width: wp('55%'),
                              textAlign: 'left',
                              color: '#000000',
                            }}>
                            {service.Balance >= 0 ? (
                              <ReactNativeNumberFormat
                                value={service.Balance}
                              />
                            ) : (
                              <Text>
                                (
                                <ReactNativeNumberFormat
                                  value={service.Balance}
                                />
                                )
                              </Text>
                            )}
                          </Text>
                        </View>

                        <View style={styles2.serviceAmountInputContainer}>
                          <Text
                            style={{
                              fontSize: hp('1.8%'),
                              width: wp('23%'),
                              textAlign: 'left',
                              paddingLeft: wp('2%'),
                              color: '#000000',
                            }}>
                            Payment :
                          </Text>
                          <View
                            style={{
                              fontSize: hp('1.8%'),
                              width: wp('55%'),
                              textAlign: 'left',
                              color: 'grey',
                              borderColor: 'grey',
                            }}>
                            <TextInput
                              keyboardType="numeric"
                              value={`${getInputValue(
                                service?.ClientProgramServiceId,
                                'service',
                                service,
                              )}`}
                              style={styles2.serviceAmountInput}
                              onChangeText={amount =>
                                updatePaymentAmount(
                                  amount,
                                  service,
                                  'Service',
                                  index,
                                )
                              }
                            />
                          </View>
                        </View>
                      </View>
                    );
                  })
                : null}
            </View>
          );
        })}
        <View style={styles2.totalAmountstep1Container}>
          {/* <Text
            style={styles2.TotalTextStyle}>
            Total
          </Text> */}
          <View style={{alignItems: 'flex-end', width: wp('30.6%')}}>
            <Text>Current Balance</Text>
            <Text style={styles2.totalBalance}>
              {getBalance(enrollmentDetails) >= 0 ? (
                <ReactNativeNumberFormat
                  value={getBalance(enrollmentDetails)}
                />
              ) : (
                <Text>
                  (
                  <ReactNativeNumberFormat
                    value={getBalance(enrollmentDetails)}
                  />
                  )
                </Text>
              )}
            </Text>
          </View>
          <View style={{alignItems: 'flex-end'}}>
            <Text>Total Payment</Text>
            <Text style={styles2.totalAmount}>
              ${getdata(paymentAmountDetail).toFixed(2)}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const getAmountValue = Services => {
    let isAmountAvailable = true;
    for (let index = 0; index < Services?.length; index++) {
      if (Number(Services[index]?.amount)) {
        isAmountAvailable = false;
        break;
      }
    }
    return isAmountAvailable;
  };
  const stepView3 = () => {
    return (
      <View style={styles2.step3Container}>
        {/* <View
          style={styles2.step3TitleContainer}>
          <Text
            style={styles2.step3AccountTitle}>
            Account
          </Text>
          <Text
            style={styles2.step3PaymentTitle}>
            Payment
          </Text>
        </View> */}
        {enrollmentAmounts.map((item, index) => {
          return (
            <View style={{width: wp('80%')}}>
              {!getAmountValue(item?.Services) && !!item?.Services?.length && (
                <View style={styles2.EnrollmentDetailContainer}>
                  <View style={styles2.EnrollmentTextContainer}>
                    {/* <Text
                      style={styles2.enrollementText}>
                      {item.Description}
                    </Text> */}
                    <View style={styles2.enrollmentTextContainer}>
                      <Text
                        style={{
                          width: wp('25%'),
                          paddingLeft: wp('2%'),
                          fontWeight: 'bold',
                        }}>
                        Enrollment :
                      </Text>
                      <Text style={styles2.enrollementText}>
                        {item.Description}
                      </Text>
                    </View>
                    {item?.Services?.map(service => {
                      return (
                        <>
                          {!!Number(service?.amount) && (
                            <View>
                              {/* <View
                                style={{
                                  width: wp('30%'),
                                  alignItems: 'flex-start',
                                }}></View> */}
                              {/* <View
                                style={styles2.ServiceDetailContainer}>
                           
                                <View
                                  style={styles2.ServiceTextContainer}>
                                  <Text
                                    style={styles2.ServiceText}>
                                    {service.Service}
                                  </Text>
                                </View>
                                <Text
                                  style={styles2.serviceAmount}>
                                  ${Number(service.amount).toFixed(2)}
                                </Text>
                              </View> */}
                              <View style={styles2.serviceDetailContainer}>
                                {/* <Text>Services</Text> */}
                                <View style={styles2.serviceNameContainer}>
                                  <Text
                                    style={{
                                      fontSize: hp('1.8%'),
                                      width: wp('23%'),
                                      textAlign: 'left',
                                      paddingLeft: wp('2%'),
                                      color: '#000000',
                                    }}>
                                    Service :
                                  </Text>
                                  <Text style={styles2.serviceNameText}>
                                    {service.Service}
                                  </Text>
                                </View>
                                {/* <View
                          style={styles2.serviceBalanceContainer}>
                                  <Text
                             
                             style={ {
                             fontSize: hp('1.8%'),
                             width: wp('23%'),
                             textAlign: 'left',
                             paddingLeft:wp('2%'),
                             color: '#000000',}}>
                             Balance :
                           </Text>
                          <Text
                            style={{
                              
                              fontSize: hp('1.8%'),
                              width: wp('55%'),
                              textAlign: 'left',
                              color: '#000000',
                            }}>
                            
                            {service.Balance >= 0 ? (
                              <ReactNativeNumberFormat
                                value={service.Balance}
                              />
                            ) : (
                              <Text>
                                (
                                <ReactNativeNumberFormat
                                  value={service.Balance}
                                />
                                )
                              </Text>
                            )}
                          </Text>
                        </View> */}

                                <View
                                  style={styles2.serviceAmountInputContainer}>
                                  <Text
                                    style={{
                                      fontSize: hp('1.8%'),
                                      width: wp('23%'),
                                      textAlign: 'left',
                                      paddingLeft: wp('2%'),
                                      color: '#000000',
                                    }}>
                                    Payment :
                                  </Text>
                                  <View
                                    style={{
                                      fontSize: hp('1.8%'),
                                      width: wp('55%'),
                                      textAlign: 'left',
                                      color: 'grey',
                                      borderColor: 'grey',
                                    }}>
                                    <Text style={styles2.serviceAmount}>
                                      ${Number(service.amount).toFixed(2)}
                                    </Text>
                                    {/* <TextInput
                         
                            keyboardType="numeric"
                            value={`${getInputValue(
                              service?.ClientProgramServiceId,
                              'service',
                              service
                            )}`}
                            style={styles2.serviceAmountInput}
                            onChangeText={(amount) =>
                              updatePaymentAmount(
                                amount,
                                service,
                                'Service',
                                index,
                              )
                            }
                            
                          /> */}
                                  </View>
                                </View>
                              </View>
                            </View>
                          )}
                        </>
                      );
                    })}
                  </View>
                </View>
              )}
              {!!Number(item?.amount) && !item?.Services?.length && (
                <View style={styles2.step3Subcontainer}>
                  {/* <View
                    style={styles2.enrollmentDetailContainer}>
                    <View
                      style={styles2.enrollmentNameContainer}>
                      <Text
                        style={styles2.enrollmentName}>
                        {item.Description}
                      </Text>
                    </View>
                    <Text
                      style={styles2.EnrollmentAmount}>
                      ${Number(item.amount).toFixed(2)}
                    </Text>
                  </View> */}
                  <View style={styles2.enrollmentContainer}>
                    <View style={styles2.enrollmentTextContainer}>
                      <Text
                        style={{
                          width: wp('25%'),
                          paddingLeft: wp('2%'),
                          fontWeight: 'bold',
                        }}>
                        Enrollment :
                      </Text>
                      <Text style={styles2.enrollementText}>
                        {item.Description}
                      </Text>
                    </View>
                    {/* {item?.Services?.length > 0 ? null : (
                  <View style={styles2.enrollmentbalanceContainer}>
                       <Text
                             
                             style={ {
                             fontSize: hp('1.8%'),
                             width: wp('23%'),
                             textAlign: 'left',
                             paddingLeft:wp('2%'),
                             color: '#000000',}}>
                           Balance :
                           </Text>
                    <Text
                      style={styles2.enrollmentbalanceText}>
                    
                      {item.Balance >= 0 ? (
                        <ReactNativeNumberFormat value={item.Balance} />
                      ) : (
                        <Text>
                          (<ReactNativeNumberFormat value={item.Balance} />)
                        </Text>
                      )}
                    </Text>
                  </View>
                )} */}

                    {!item?.Services?.length && (
                      <View
                        style={{
                          justifyContent: 'center',

                          height: hp('4%'),
                          width: wp('80%'),
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          paddingBottom: hp('1%'),
                          // marginTop:hp('0.5%'),
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: hp('1.8%'),
                            width: wp('23%'),
                            textAlign: 'left',
                            paddingLeft: wp('2%'),
                            color: '#000000',
                          }}>
                          Payment :
                        </Text>
                        <View
                          style={{
                            fontSize: hp('1.8%'),
                            width: wp('55%'),
                            textAlign: 'left',
                            color: 'grey',
                            borderColor: 'grey',
                          }}>
                          <Text style={styles2.EnrollmentAmount}>
                            ${Number(item.amount).toFixed(2)}
                          </Text>
                          {/* <TextInput
                      multiline={false}
                      mode="outlined"
                    
                      numberOfLines={1}
                      style={styles2.enrollmentAmountInput}
                      value={`${getInputValue(
                        item?.ClientProgramEnrollmentId,
                        'Enrollment',
                      )}`}
                      keyboardType="numeric"
                      onChangeText={(amount) =>
                        updatePaymentAmount(amount, item, 'Enrollment', index)
                      }
                    /> */}
                        </View>
                      </View>
                    )}
                  </View>
                </View>
              )}
            </View>
          );
        })}
        <View style={styles2.totalAmountContainer}>
          <Text style={styles2.totalPaymentAmount}>Total Payment :</Text>
          <Text style={styles2.paymentAmountValue}>
            ${getdata(paymentAmountDetail).toFixed(2)}
          </Text>
        </View>
        <View style={styles2.paymentMethodContainer}>
          <Text style={styles2.paymentMethodText}>Payment Method :</Text>
          <Text style={{fontSize: hp('1.5%')}}> {selectedPaymentMethod}</Text>
        </View>

        <View style={{width: wp('81%'), marginTop: hp('1%')}}>
          <Text style={{fontWeight: 'bold', fontSize: hp('1.7%')}}>
            Note :{' '}
            <Text style={{fontWeight: 'normal', fontSize: hp('1.7%')}}>
              Please review the above information carefully. Your payment will
              be processed when you tap the next button.
            </Text>{' '}
          </Text>
        </View>
      </View>
    );
  };

  const selectedDropdownValue = value => {
    console.log('selected value', value);
    const month = String(value.CcExp).slice(0, 2);
    const year = String(String(value.CcExp).slice(2, value.CcExp.length));
    console.log('month', month);
    console.log('year', year);
    const date = new Date('20' + year, month);
    const currentdate = new Date();
    if (date < currentdate) {
      alert('The card is expired,Please select another card');
    } else {
      setSelectPaymentMethod(
        value.CardType.toUpperCase() +
          '( **** **** **** ' +
          showCardNumber(value.CardNumber) +
          ')',
      );
      setcustomerVaultId(value.CustomerVaultId);
    }
  };

  const hideAddAgendaModal = () => {
    setDropDownModal(false);
    setDropDownList([]);
  };

  const stepView2 = () => {
    return (
      <View style={styles2.step2Container}>
        <TouchableOpacity
          style={styles.touchableDropdownField}
          onPress={() => showPaymentMethods()}>
          {selectedPaymentMethod === '' ? (
            <Text>Choose a payment method</Text>
          ) : (
            <Text>{selectedPaymentMethod}</Text>
          )}

          <Image
            source={require('../../../assets/images/dropdown_icon.png')}
            style={styles.fieldArrowIcon}
          />
        </TouchableOpacity>

        {dropdownList?.length !== 0 ? (
          <DropDownModal
            showDropdownModal={showDropdownModal}
            selectedDropdownValue={value => selectedDropdownValue(value)}
            agendaData={dropdownList}
            onClose={() => hideAddAgendaModal()}
          />
        ) : null}
      </View>
    );
  };

  const stepView4 = () => {
    return (
      <View>
        {paymentResponse.Success ? (
          <View>
            <View style={{width: wp('60%'), flexDirection: 'row'}}>
              <Text
                style={{
                  width: wp('30%'),
                  textAlign: 'left',
                  fontWeight: 'bold',
                }}>
                Transaction Id:
              </Text>
              <Text
                style={{
                  width: wp('30%'),
                  textAlign: 'left',
                  fontWeight: 'bold',
                }}>
                {paymentResponse.transactionid}
              </Text>
            </View>
            <View style={{width: wp('60%'), flexDirection: 'row'}}>
              <Text
                style={{
                  width: wp('30%'),
                  textAlign: 'left',
                  fontWeight: 'bold',
                }}>
                Amount:
              </Text>
              <Text
                style={{
                  width: wp('30%'),
                  textAlign: 'left',
                  fontWeight: 'bold',
                }}>
                ${getdata(paymentAmountDetail).toFixed(2)}
              </Text>
            </View>
            <Text>{paymentResponse.Message}</Text>
          </View>
        ) : (
          <View>
            {/* {paymentResponse.Message != null ? ( */}
            <Text>{paymentResponse.Message}</Text>
            {/* ) : null} */}
            {/* {paymentResponse.responsetext != null && findSubString(paymentResponse.responsetext)==0 ? (
              <Text>{paymentResponse.responsetext}</Text>
            ) : null}
            {paymentResponse.responsetext!=null && findSubString(paymentResponse.responsetext)>=1?
            (<Text style={{width:wp('85%')}}>
              Duplicate transactions are not allowed immediately , Please try after 5 minutes.
            </Text>)
            :null
            } */}
          </View>
        )}
      </View>
    );
  };

  const handleBack = () => {
    if (paymentResponse.Success) {
      return false;
    } else {
      return true;
    }
  };
  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.viewHeader}>
        <Header
          drawerIcon={true}
          messageIcon={true}
          bellIcon={true}
          navigation={navigation}
        />
      </View>
      <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.container2}>
          <View style={styles.innerContainer2}>
            {enrollmentDetails.length > 0 ? (
              <View style={styles.viewMainStepper}>
                <StepperContainer submitButtonText={'Finish'}>
                  <StepView
                    title="Payment Amount"
                    onNext={() => handleNext(1)}
                    onPrevious={true}>
                    {stepView1()}
                  </StepView>

                  <StepView title="Payment Method" onNext={() => handleNext(2)}>
                    {stepView2()}
                  </StepView>
                  <StepView title="Summary" onNext={() => handleNext(3)}>
                    {stepView3()}
                  </StepView>

                  <StepView
                    title="Confirmation"
                    onPrevious={() => handleBack()}
                    onNext={() => handleNext(4)}>
                    {stepView4()}
                  </StepView>
                </StepperContainer>
              </View>
            ) : null}
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default MakePayment;

const styles2 = StyleSheet.create({
  step1TitleContainer: {
    width: wp('81%'),
    flexDirection: 'row',
    marginTop: hp('1%'),
    //backgroundColor:'pink'
  },
  accountTitleText: {
    width: wp('27.6%'),
    fontWeight: 'bold',
    fontSize: hp('1.9%'),
    textAlign: 'left',
  },
  balanceTitleText: {
    width: wp('25.6%'),
    fontWeight: 'bold',
    fontSize: hp('1.9%'),
    textAlign: 'center',
  },
  paymentTitleText: {
    width: wp('27.6%'),
    fontWeight: 'bold',
    fontSize: hp('1.9%'),
    textAlign: 'center',
  },
  enrollmentContainer: {
    // flexDirection: 'row',
    width: wp('78%'),
    // marginTop: hp('1%'),
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    //marginLeft:wp('1%'),
    // borderWidth:1,
    // borderColor:'lightgrey',
    // paddingVertical:hp('1'),
  },
  enrollmentTextContainer: {
    width: wp('78%'),
    backgroundColor: '#D3D3D3',
    // alignItems: 'flex-start',
    flexDirection: 'row',
    marginBottom: hp('1%'),
    paddingVertical: hp('2%'),
    // marginTop:hp('1%'),
  },
  EnrollmentTextContainer: {
    width: wp('40%'),
    alignItems: 'flex-start',
  },
  enrollementText: {
    width: wp('55%'),

    fontWeight: 'bold',
    fontSize: hp('1.7%'),
    color: '#000',
    textAlign: 'left',
  },

  enrollmentbalanceContainer: {
    flexDirection: 'row',
    width: wp('80%'),
    alignItems: 'center',
    marginBottom: hp('1%'),
    marginLeft: wp('2%'),
  },
  enrollmentbalanceText: {
    width: wp('55%'),
    textAlign: 'left',
    paddingRight: wp('5%'),
  },
  enrollmentAmountInputContainer: {
    justifyContent: 'center',
    //  backgroundColor:''
    height: hp('4.5%'),
    width: wp('80%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: hp('1%'),
    marginTop: hp('0.5%'),
    alignItems: 'center',
    marginBottom: hp('1%'),
    marginLeft: wp('2%'),
  },
  enrollmentAmountInput: {
    fontSize: hp('1.6%'),
    //marginHorizontal: wp('1%'),
    width: wp('35%'),
    height: Platform.OS === 'android' ? hp('4.5%') : hp('3.5%'),
    textAlign: 'left',
    paddingRight: wp('2%'),
    paddingLeft: wp('5%'),
    textAlignVertical: 'center',
    justifyContent: 'center',
    // fontSize:hp('1.9%'),
    borderWidth: 1,
    borderColor: 'lightgray',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    shadowOpacity: 0.4,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
  },
  serviceDetailContainer: {
    // flexDirection: 'row',
    // marginLeft:wp('1%'),
    width: wp('78%'),
    // marginBottom: hp('0.5%'),
    // alignItems: 'fl',
    backgroundColor: '#F5F5F5',
    //  marginHorizontal:wp('1%'),
    paddingVertical: hp('1%'),
  },
  serviceNameContainer: {
    width: wp('80%'),
    // alignItems: 'flex-start',
    flexDirection: 'row',
  },
  serviceNameText: {
    fontSize: hp('1.8%'),
    width: wp('55%'),
    textAlign: 'left',
    color: '#000000',
  },
  serviceBalanceContainer: {
    width: wp('80%'),
    flexDirection: 'row',
  },
  serviceAmountInputContainer: {
    flexDirection: 'row',
    height: hp('4.5%'),
    width: wp('80%'),
    marginTop: hp('0.5%'),
    flexDirection: 'row',
    // alignItems: 'center',
    marginBottom: hp('1%'),
  },
  serviceAmountInput: {
    fontSize: hp('1.6%'),
    //marginHorizontal: wp('1%'),
    width: wp('35%'),
    height: Platform.OS === 'android' ? hp('4.5%') : hp('3.5%'),
    textAlign: 'left',
    paddingRight: wp('2%'),
    paddingLeft: wp('5%'),
    textAlignVertical: 'center',

    borderWidth: 1,

    borderColor: 'lightgray',
    shadowColor: '#000000',
    justifyContent: 'center',
    // alignItems:'center',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    shadowOpacity: 0.4,

    backgroundColor: '#fff',
  },
  totalAmountContainer: {
    width: wp('80%'),

    flexDirection: 'row',
    alignItems: 'flex-start',
    //  justifyContent:'center',
    marginTop: hp('4%'),
  },
  TotalTextStyle: {
    width: wp('22.6%'),
    textAlign: 'center',
    fontWeight: 'bold',
  },
  totalBalance: {
    textAlign: 'left',
    // fontWeight: 'bold',
    paddingRight: wp('2%'),
  },
  totalAmount: {
    width: wp('26.6%'),
    textAlign: 'center',
    fontWeight: 'bold',
  },
  step2Container: {height: 'auto', width: wp('81%')},
  step3Container: {height: 'auto', width: wp('100%')},
  step3TitleContainer: {
    width: wp('80%'),
    flexDirection: 'row',
    marginTop: hp('1%'),
  },
  step3AccountTitle: {
    width: wp('40%'),
    fontWeight: 'bold',
    fontSize: hp('1.9%'),
    textAlign: 'left',
  },
  step3PaymentTitle: {
    width: wp('40%'),
    fontWeight: 'bold',
    fontSize: hp('1.9%'),
    textAlign: 'right',
  },
  EnrollmentDetailContainer: {
    flexDirection: 'row',
    width: wp('78%'),
    marginTop: hp('1%'),
    //alignItems: 'center',
    backgroundColor: '#D3D3D3',
  },
  ServiceText: {
    fontSize: hp('1.8%'),
    // width: wp('25%'),
    textAlign: 'left',
    color: 'grey',
  },
  ServiceTextContainer: {
    width: wp('40%'),
    alignItems: 'flex-start',
  },
  ServiceDetailContainer: {
    flexDirection: 'row',
    width: wp('80%'),
    marginBottom: hp('1%'),
    alignItems: 'center',
  },
  serviceAmount: {
    width: wp('40%'),
    textAlign: 'left',
  },
  enrollmentName: {
    textAlign: 'center',
    fontSize: hp('1.8%'),

    textAlign: 'left',
    fontWeight: 'bold',
  },
  enrollmentNameContainer: {
    width: wp('40%'),
    alignItems: 'flex-start',
  },
  enrollmentDetailContainer: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  step3Subcontainer: {
    flexDirection: 'row',
    width: wp('78%'),
    marginTop: hp('1%'),
    alignItems: 'center',
  },
  EnrollmentAmount: {
    width: wp('40%'),
    textAlign: 'left',
  },
  totalAmountstep1Container: {
    width: wp('70%'),
    height: hp('5%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    //  backgroundColor:'pink',
    marginTop: hp('4%'),
  },
  totalPaymentAmount: {
    width: wp('30%'),
    textAlign: 'left',
    fontWeight: 'bold',
    // backgroundColor:'skyblue'
  },
  paymentAmountValue: {
    width: wp('40%'),
    textAlign: 'left',
    fontWeight: 'bold',
  },
  paymentMethodContainer: {
    marginTop: hp('2%'),
    height: hp('5%'),
    width: wp('80%'),
    alignItems: 'flex-start',
  },
  paymentMethodText: {fontWeight: 'bold', fontSize: hp('1.7%')},
});
