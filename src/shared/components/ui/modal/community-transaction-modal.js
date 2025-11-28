import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import {ReactNativeNumberFormat} from '../../functional/currency-formatter';

const CommunityTransactionModal = ({
  showModal,
  onClose,
  transaction,
  FromResidentialFinancial,
}) => {
  let transactionDetail = [];

  transactionDetail.push(transaction);
  return (
    <Modal visible={showModal} transparent={true}>
      <View style={modalStyles.main}>
        <View style={modalStyles.textMainView}>
          <View style={modalStyles.textSubView}>
            <Text style={modalStyles.transText}>Transaction Details</Text>
            <TouchableOpacity onPress={() => onClose()}>
              <Image
                source={require('../../../../assets/images/close.png')}
                style={modalStyles.closeImage}
              />
            </TouchableOpacity>
          </View>
          <View style={modalStyles.flatMain}>
            <FlatList
              data={transactionDetail}
              contentContainerStyle={{flexGrow: 1}}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => {
                return (
                  <View>
                    {item.TransactionType !== null ? (
                      <View style={modalStyles.flatView1}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Transaction Type:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text>{item.TransactionType}</Text>
                        </View>
                      </View>
                    ) : null}

                    {item.TransactionAmount !== null ? (
                      <View style={modalStyles.amoutView}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Transaction Amount:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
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
                    {!FromResidentialFinancial && item.PaymentType !== null ? (
                      <View style={modalStyles.flatView1}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Payment Type:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text>{item.PaymentType}</Text>
                        </View>
                      </View>
                    ) : null}

                    {!FromResidentialFinancial &&
                    item.PaymentLocation !== null ? (
                      <View style={modalStyles.amoutView}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Payment Location:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text>{item.PaymentLocation}</Text>
                        </View>
                      </View>
                    ) : null}
                    {!FromResidentialFinancial &&
                    item.ReceiptNumber !== null ? (
                      <View style={modalStyles.flatView1}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Receipt Number:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text> {item.ReceiptNumber}</Text>
                        </View>
                      </View>
                    ) : null}
                    {!FromResidentialFinancial && item.DueDate !== null ? (
                      <View style={modalStyles.amoutView}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Due Date:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text>
                            {moment(item.DueDate).format('MM/DD/YYYY')}
                          </Text>
                        </View>
                      </View>
                    ) : null}
                    {FromResidentialFinancial &&
                    item.TransactionDate !== null ? (
                      <View style={modalStyles.amoutView}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Due Date:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text>
                            {moment(item.TransactionDate).format('MM/DD/YYYY')}
                          </Text>
                        </View>
                      </View>
                    ) : null}

                    {!FromResidentialFinancial && item.FeeType !== null ? (
                      <View style={modalStyles.flatView1}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Fee Type</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text>{item.FeeType}</Text>
                        </View>
                      </View>
                    ) : null}
                    {!FromResidentialFinancial && item.Service !== null ? (
                      <View style={modalStyles.amoutView}>
                        <View style={modalStyles.transTypeView}>
                          <Text>Service:</Text>
                        </View>
                        <View style={modalStyles.transTypeView2}>
                          <Text>{item.Service}</Text>
                        </View>
                      </View>
                    ) : null}
                  </View>
                );
              }}></FlatList>
          </View>
          <View style={modalStyles.closeView1}>
            <TouchableOpacity
              style={modalStyles.closeView2}
              onPress={() => onClose()}>
              <Text style={modalStyles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CommunityTransactionModal;

const modalStyles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textMainView: {
    height: hp('70%'),
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  textSubView: {
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '5%',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  transText: {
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
  flatMain: {
    height: hp('50.5%'),
    backgroundColor: 'transparent',
    paddingTop: '2%',
  },
  flatView1: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#F3F3F3',
    paddingVertical: '3%',
  },
  transTypeView: {
    height: 'auto',
    width: wp('43%'),
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  transTypeView2: {
    height: 'auto',
    width: wp('42%'),
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    backgroundColor: 'transparent',
  },
  amoutView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    paddingVertical: '3%',
  },
  closeView1: {
    height: hp('9.5%'),
    backgroundColor: 'transparent',
    alignItems: 'flex-end',
    justifyContent: 'center',
    borderTopWidth: 0.3,
    borderTopColor: '#D6D6D6',
  },
  closeView2: {
    height: '52%',
    width: '20%',
    backgroundColor: '#6C757D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '7%',
    borderRadius: 6,
  },
  closeText: {
    fontSize: hp('2%'),
    color: '#FFFFFF',
  },
});
