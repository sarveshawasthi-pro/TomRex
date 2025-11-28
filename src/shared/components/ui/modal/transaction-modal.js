import React  from 'react';
import { View, Text, FlatList, Image, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import moment from 'moment';
import { ReactNativeNumberFormat } from '../../functional/currency-formatter';

const TransactionModal = ({ showModal, onClose, transaction }) => {
    
    let transactionDetail = [];
    transactionDetail.push(transaction)
    return (
        <Modal visible={showModal}
            transparent={true}>
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ height: hp('70%'), width: wp('85%'), backgroundColor: '#FFFFFF', borderRadius: 5 }}>
                    <View style={{ height: hp('10%'), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '5%', backgroundColor: '#2196F3', borderTopLeftRadius: 5, borderTopRightRadius: 5 }}>
                        <Text style={{ fontSize: hp('2.6%'), fontWeight: "bold", color: '#FFFFFF' }}>
                            Transaction Details
                                </Text>
                        <TouchableOpacity onPress={() => onClose()}>
                            <Image source={require('../../../../assets/images/close.png')} style={{ height: hp('5%'), width: wp('4%'), resizeMode: 'contain', marginRight: '6%' }} />
                        </TouchableOpacity>
                    </View>
                    <View style={{ height: hp('50.5%'), backgroundColor: 'transparent', paddingTop: '2%' }}>
                        <FlatList data={transactionDetail}
                            contentContainerStyle={{ flexGrow: 1 }}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item, index }) => {
                                return (<View>
                                    {item.TransactionType !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Transaction Type:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.TransactionType}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.TransactionDate !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Transaction  Date:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {moment(item.TransactionDate).format("MM/DD/YYYY")}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.CheckDate !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Check Date:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {moment(item.CheckDate).format("MM/DD/YYYY")}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.TransactionAmount !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Transaction Amount:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            {item.TransactionAmount >= 0 ?
                                                <ReactNativeNumberFormat value={item.TransactionAmount} />
                                                :
                                                <Text>(<ReactNativeNumberFormat value={item.TransactionAmount} />)</Text>
                                            }
                                        </View>
                                    </View> : null}
                                    {item.PayPeriodStartDate !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Pay Period Start Date:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {moment(item.PayPeriodStartDate).format("MM/DD/YYYY")}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.PayPeriodEndDate !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Pay Period End Date:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {moment(item.PayPeriodEndDate).format("MM/DD/YYYY")}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.GrossPay !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Gross Pay:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            {item.GrossPay >= 0 ?
                                                <ReactNativeNumberFormat value={item.GrossPay} />
                                                :
                                                <Text>(<ReactNativeNumberFormat value={item.GrossPay} />)</Text>
                                            }
                                        </View>
                                    </View> : null}
                                    {item.NetPay !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Net Pay:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            {item.NetPay >= 0 ?
                                                <ReactNativeNumberFormat value={item.NetPay} />
                                                :
                                                <Text>(<ReactNativeNumberFormat value={item.NetPay} />)</Text>
                                            }
                                        </View>
                                    </View> : null}
                                    {item.HoursWorked !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Hours Worked:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>{item.HoursWorked}</Text>
                                        </View>
                                    </View> : null}
                                    {item.Tips !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Tips:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            {item.Tips >= 0 ?
                                                <ReactNativeNumberFormat value={item.Tips} />
                                                :
                                                <Text>(<ReactNativeNumberFormat value={item.Tips} />)</Text>
                                            }
                                        </View>
                                    </View> : null}
                                    {item.Payee !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Payee:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>{item.Payee}</Text>
                                        </View>
                                    </View> : null}
                                    {item.AdditionalPayeeInfo !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Additional Payee Info:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.AdditionalPayeeInfo}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.Comments !== null ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('43%'), alignItems: 'flex-start', justifyContent: 'flex-start', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Comments:
                                        </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('42%'), alignItems: 'flex-start', justifyContent: 'flex-start', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.Comments}
                                            </Text>
                                        </View>
                                    </View> : null}
                                </View>)
                            }}>

                        </FlatList>
                    </View>
                    <View style={{ height: hp('9.5%'), backgroundColor: 'transparent', alignItems: 'flex-end', justifyContent: 'center', borderTopWidth: 0.3, borderTopColor: '#D6D6D6' }}>
                        <TouchableOpacity style={{ height: '52%', width: '20%', backgroundColor: '#6C757D', alignItems: 'center', justifyContent: 'center', marginRight: '7%', borderRadius: 6 }} 
                        onPress={() => onClose()}>
                            <Text style={{ fontSize: hp('2%'), color: '#FFFFFF' }}>
                                Close
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>

    )
}

export default TransactionModal;