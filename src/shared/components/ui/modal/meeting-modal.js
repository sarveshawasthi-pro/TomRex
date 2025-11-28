import React from 'react';
import { View, Text, FlatList, Image, Modal, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import FormatDateTime from '../../functional/date-time-formatter'

const MeetingModal = ({ showModal, onClose, meeting, navigation }) => {
    let MeetingData = [];
    MeetingData.push(meeting)

    const navigateTo = (navigation) => {
        onClose()
        navigation.navigate('Agendas')
    }
    return (

        <Modal visible={showModal}
            transparent={true}>
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ height: hp('70%'), width: wp('85%'), backgroundColor: '#FFFFFF', borderRadius: 5 }}>
                    <View style={{ height: hp('10%'), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '5%', backgroundColor: '#2196F3', borderTopLeftRadius: 5, borderTopRightRadius: 5 }}>
                        <Text style={{ fontSize: hp('2.6%'), fontWeight: "bold", color: '#FFFFFF' }}>
                            Meeting Details
                        </Text>
                        <TouchableOpacity onPress={() => onClose()}>
                            <Image source={require('../../../../assets/images/close.png')} style={{ height: hp('5%'), width: wp('4%'), resizeMode: 'contain', marginRight: '6%' }} />
                        </TouchableOpacity>
                    </View>
                    <View style={{ height: hp('50.5%'), backgroundColor: 'transparent', paddingTop: '2%' }}>
                        <FlatList data={MeetingData}
                            contentContainerStyle={{ flexGrow: 1 }}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item, index }) => {
                                return (<View>
                                    {item.Title !== '' ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Title:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.Title}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.MeetingTypeDescription !== '' ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: 'transparent', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Type:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.MeetingTypeDescription}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.MeetingLocationDescription !== '' ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Location:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.MeetingLocationDescription}
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.StartTime ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#FFFFFF', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Start Time:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                <FormatDateTime date={item.StartTime} format={"MM/DD/YYYY hh:mm A"} />
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.EndTime ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                End Time:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                <FormatDateTime date={item.EndTime} format={"MM/DD/YYYY hh:mm A"} />
                                            </Text>
                                        </View>
                                    </View> : null}
                                    {item.MeetingTravelNotes !== '' ? <View style={{ flexDirection: 'row', width: wp('85%'), backgroundColor: '#F3F3F3', paddingVertical: '3%' }}>
                                        <View style={{ height: 'auto', width: wp('39%'), alignItems: 'flex-start', justifyContent: 'center', paddingLeft: '5%', backgroundColor: 'transparent' }}>
                                            <Text>
                                                Travel Notes:
                                            </Text>
                                        </View>
                                        <View style={{ height: 'auto', width: wp('45%'), alignItems: 'flex-start', justifyContent: 'center', backgroundColor: 'transparent' }}>
                                            <Text>
                                                {item.MeetingTravelNotes}
                                            </Text>
                                        </View>
                                    </View> : null}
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

export default MeetingModal;