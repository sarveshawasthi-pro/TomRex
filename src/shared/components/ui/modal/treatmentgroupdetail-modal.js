import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, Modal, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FormatDateTime from '../../functional/date-time-formatter'
const Data = [{ Name: "Navdeep", Company: 'ABC' }, { Name: "Rohit", Company: 'ABC' },
{ Name: "Mohit", Company: 'ABC' }, { Name: "Himanshu", Company: 'ABC' },
{ Name: "Shubham", Company: 'ABC' }, { Name: "Jass", Company: 'ABC' },
{ Name: "Navdeep", Company: 'ABC' }, { Name: "Rohit", Company: 'ABC' },
{ Name: "Mohit", Company: 'ABC' }, { Name: "Himanshu", Company: 'ABC' },
{ Name: "Shubham", Company: 'ABC' }, { Name: "Jass", Company: 'ABC' },
{ Name: "Navdeep", Company: 'ABC' }, { Name: "Rohit", Company: 'ABC' },
{ Name: "Mohit", Company: 'ABC' }, { Name: "Himanshu", Company: 'ABC' },
{ Name: "Shubham", Company: 'ABC' }, { Name: "Jass", Company: 'ABC' },
{ Name: "Navdeep", Company: 'ABC' }, { Name: "Rohit", Company: 'ABC' },
{ Name: "Mohit", Company: 'ABC' }, { Name: "Himanshu", Company: 'ABC' },
{ Name: "Shubham", Company: 'ABC' }, { Name: "Jass", Company: 'ABC' }]

const TreatmentDetailModal = ({ onPress, onClose, treatment, navigation }) => {
    let TreatmentData = [];
    TreatmentData.push(treatment)

    const navigateTo = (navigation) => {
        onClose()
        navigation.navigate('Agendas')
    }
    return (
        <Modal visible={onPress}
            transparent={true}>
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ height: hp('70%'), width: wp('85%'), backgroundColor: '#FFFFFF', borderRadius: 5 }}>
                    <View style={{ height: hp('10%'), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '5%', backgroundColor: '#2196F3', borderTopLeftRadius: 5, borderTopRightRadius: 5 }}>
                        <Text style={{ fontSize: hp('2.6%'), fontWeight: "bold", color: '#FFFFFF' }}>
                            Group Details
                        </Text>
                        <TouchableOpacity onPress={() => onClose()}>
                            <Image source={require('../../../../assets/images/close.png')} style={{ height: hp('5%'), width: wp('4%'), resizeMode: 'contain', marginRight: '6%' }} />
                        </TouchableOpacity>
                    </View>
                    <View style={{ height: hp('50.5%'), backgroundColor: 'transparent', paddingTop: '2%' }}>
                        <FlatList data={TreatmentData}
                            contentContainerStyle={{ flexGrow: 1 }}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item, index }) => {
                                return (<View>
                                    <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Name:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.Name}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: 'transparent', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Location:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.Location}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Start Time:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                <FormatDateTime date={item.StartDate} format={"MM/DD/YYYY"} /> <FormatDateTime date={item.StartDate} format={"hh:mm A"} />
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                End Time:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                <FormatDateTime date={item.EndDate} format={"MM/DD/YYYY"} /> <FormatDateTime date={item.EndDate} format={"hh:mm A"} />
                                            </Text>
                                        </View>
                                    </View>
                                </View>)
                            }}>
                        </FlatList>
                    </View>
                    <View style={{ height: hp('9.5%'), flexDirection: 'row', backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'flex-end', borderTopWidth: 0.3, borderTopColor: '#D6D6D6' }}>
                        {navigation && <TouchableOpacity style={{ height: '52%', width: '20%', flexDirection: 'row', backgroundColor: '#2196F3', alignItems: 'center', justifyContent: 'center', marginRight: '4%', borderRadius: 6 }}
                            onPress={() => navigateTo(navigation)}>
                            <Text style={{ fontSize: hp('2%'), marginLeft: '4%', marginBottom: '3%', backgroundColor: 'transparent', color: '#FFFFFF' }}>
                                Go
                            </Text>
                            <Image source={require('../../../../assets/images/right-arrow.png')} style={{ height: hp('3%'), width: wp('3.5%'), resizeMode: 'contain', marginLeft: '8%', backgroundColor: 'transparent' }} />
                        </TouchableOpacity>}
                        <TouchableOpacity style={{ height: '52%', width: '20%', backgroundColor: '#6C757D', alignItems: 'center', justifyContent: 'center', marginRight: '4%', borderRadius: 6 }} onPress={() => onClose()}>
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

export default TreatmentDetailModal;