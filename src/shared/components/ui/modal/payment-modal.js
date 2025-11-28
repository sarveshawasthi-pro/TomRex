import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import {ReactNativeNumberFormat} from '../../functional/currency-formatter';

const PaymentModal = ({showModal, onClose, transaction}) => {
  let transactionDetail = [];
  transactionDetail.push(transaction);
  return (
    <Modal visible={showModal} transparent={true}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.4)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View
          style={{
            height: hp('70%'),
            width: wp('85%'),
            backgroundColor: '#FFFFFF',
            borderRadius: 5,
          }}>
          <View
            style={{
              height: hp('10%'),
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: '5%',
              backgroundColor: '#2196F3',
              borderTopLeftRadius: 5,
              borderTopRightRadius: 5,
            }}>
            <Text
              style={{
                fontSize: hp('2.6%'),
                fontWeight: 'bold',
                color: '#FFFFFF',
              }}>
              Payment Details
            </Text>
            <TouchableOpacity onPress={() => onClose()}>
              <Image
                source={require('../../../../assets/images/close.png')}
                style={{
                  height: hp('5%'),
                  width: wp('4%'),
                  resizeMode: 'contain',
                  marginRight: '6%',
                }}
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              height: hp('50.5%'),
              backgroundColor: 'transparent',
              paddingTop: '2%',
            }}>
            <FlatList
              data={transactionDetail}
              contentContainerStyle={{flexGrow: 1}}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => {
                return (
                  <View>
                    {item.TransactionAmount !== null ? (
                      <View
                        style={{
                          flexDirection: 'row',
                          width: wp('85%'),
                          backgroundColor: '#FFFFFF',
                          paddingVertical: '3%',
                        }}>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('43%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            paddingLeft: '5%',
                            backgroundColor: 'transparent',
                          }}>
                          <Text>Total Amount:</Text>
                        </View>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('42%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            backgroundColor: 'transparent',
                          }}>
                          {item.TransactionAmount >= 0 ? (
                            <ReactNativeNumberFormat
                              value={item.TransactionAmount}
                            />
                          ) : (
                            <Text>
                              (
                              <ReactNativeNumberFormat
                                value={item.TransactionAmount}
                              />
                              )
                            </Text>
                          )}
                        </View>
                      </View>
                    ) : null}
                    {item.PaymentType !== null ? (
                      <View
                        style={{
                          flexDirection: 'row',
                          width: wp('85%'),
                          backgroundColor: '#F3F3F3',
                          paddingVertical: '3%',
                        }}>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('43%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            paddingLeft: '5%',
                            backgroundColor: 'transparent',
                          }}>
                          <Text>Status:</Text>
                        </View>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('42%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            backgroundColor: 'transparent',
                          }}>
                          <Text>
                            {item.TransactionStatus === 1
                              ? 'Success'
                              : 'Failed'}
                          </Text>
                        </View>
                      </View>
                    ) : null}

                    {/* {item.PaymentTypeId !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                            Payment Type Id:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                               {item.PaymentTypeId}
                                            </Text>
                                        </View>
                                    </View> : null} */}

                    {item.PaymentLocation !== null ? (
                      <View
                        style={{
                          flexDirection: 'row',
                          width: wp('85%'),
                          backgroundColor: '#FFFFFF',
                          paddingVertical: '3%',
                        }}>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('43%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            paddingLeft: '5%',
                            backgroundColor: 'transparent',
                          }}>
                          <Text>Date/Time</Text>
                        </View>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('42%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            backgroundColor: 'transparent',
                          }}>
                          <Text>
                            {moment(item.TransactionDate).format(
                              'MM/DD/YYYY hh:mm A',
                            )}
                          </Text>
                        </View>
                      </View>
                    ) : null}

                    {/* {item.PaymentLocationId !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                            Payment Location Id:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.PaymentLocationId}
                                            </Text>
                                        </View>
                                    </View> : null} */}
                    {item.ReceiptNumber !== null ? (
                      <View
                        style={{
                          flexDirection: 'row',
                          width: wp('85%'),
                          backgroundColor: '#F3F3F3',
                          paddingVertical: '3%',
                        }}>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('42%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            paddingLeft: '5%',
                            backgroundColor: 'transparent',
                          }}>
                          <Text>Transaction Id:</Text>
                        </View>
                        <View
                          style={{
                            height: 'auto',
                            width: wp('43%'),
                            alignItems: 'flex-start',
                            justifyContent: 'flex-start',
                            backgroundColor: 'transparent',
                          }}>
                          <Text> {item.MeridianTransactionId}</Text>
                        </View>
                      </View>
                    ) : null}

                    {/*                                    
                                     {item.BadDebtTypeText !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                            Bad Debt Type:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.BadDebtTypeText}
                                            </Text>
                                        </View>
                                    </View> : null} */}
                  </View>
                );
              }}></FlatList>
          </View>
          <View
            style={{
              height: hp('9.5%'),
              backgroundColor: 'transparent',
              alignItems: 'flex-end',
              justifyContent: 'center',
              borderTopWidth: 0.3,
              borderTopColor: '#D6D6D6',
            }}>
            <TouchableOpacity
              style={{
                height: '52%',
                width: '20%',
                backgroundColor: '#6C757D',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '7%',
                borderRadius: 6,
              }}
              onPress={() => onClose()}>
              <Text style={{fontSize: hp('2%'), color: '#FFFFFF'}}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default PaymentModal;
