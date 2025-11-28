
import React, { useEffect, useState } from 'react';
import { View, Modal, Text, TouchableOpacity, Image, FlatList, ScrollView ,Alert} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { apiService } from '../../../../services/api.service';
import { Card } from 'react-native-elements'
import { styles } from '../../../../assets/global-css/agenda';
import ApiLoader from '../api-loader';
import RadioForm, { RadioButton, RadioButtonInput, RadioButtonLabel } from 'react-native-simple-radio-button';

const ClientAllowLeavesModal = ({ visible, onClose, auth }) => {
    const [type, setType] = React.useState('W');
    const [count, setCount] = useState(0);
    const [allowableLeaves, setallowableLeaves] = useState(0);
    const [showLeaveType, setLeaveType] = useState(true);
    const [isLoading, setLoading] = useState(false);
    const [showDestinationType, setDestinationType] = useState(false);

    let radio_props = [
        { label: 'Week', value: 'W' },
        { label: 'Month', value: 'M' }
    ]
    const [data] = useState({ ProgramPhaseId: auth.PhaseId, ClientId: auth.ClientId, ScheduledDate: new Date(), Type: type });
    useEffect(() => {
        fetchdata();
    }, [data]);

    function fetchdata() {
        toggleLoader(true);
        apiService.post('GETALLOWABLELEAVES', data).then(response => {
            if (response.data.Success) {

                setallowableLeaves(response.data)

                setCount(response.data.AllowedLeaveTypes)
                toggleLoader(false);
            }

        }, error => {
            this.toggleLoader(false);
                if (error) {
                    if(error == "Unauthorized access"){
                       Alert.alert('Warning!', 'Session expired. Please login again', [{
                           text: 'OK', onPress: () => this.props.navigation.navigate("Login")
                       }]);
                    }
                    else{
                       Alert.alert('Warning!', error, [{
                           text: 'OK'
                       }]);
                    }
                   }
        })

    }
    const toggleLoader = (loading) => {
        setLoading(loading)
    }
    const handleChange = (value) => {
        setType(value)
        let data = {
            ProgramPhaseId: auth.PhaseId, ClientId: auth.ClientId, ScheduledDate: new Date(), Type: value
        }
        apiService.post('GETALLOWABLELEAVES', data).then(response => {
            if (response.data.Success) {

                setallowableLeaves(response.data)
                if (showLeaveType) {
                    setCount(response.data.AllowedLeaveTypes)
                }
                else if (showDestinationType) {
                    setCount(response.data.AllowedScheduleTypes)
                }

            }

        }, error => {
            this.toggleLoader(false);
                if (error) {
                    if(error == "Unauthorized access"){
                       Alert.alert('Warning!', 'Session expired. Please login again', [{
                           text: 'OK', onPress: () => this.props.navigation.navigate("Login")
                       }]);
                    }
                    else{
                       Alert.alert('Warning!', error, [{
                           text: 'OK'
                       }]);
                    }
                   }
        })
    }

    const showLeaveTypeData = () => {
        setLeaveType(true);
        setDestinationType(false);
        setCount(allowableLeaves.AllowedLeaveTypes)
        // alert("showLeaveTypeData called")
    }

    const showDestinationTypeData = () => {
        // alert("showDestinatioTypeData called")
        setLeaveType(false);
        setDestinationType(true);
        setCount(allowableLeaves.AllowedScheduleTypes)
    }
    return (
        <Modal visible={visible} transparent={true}>
            <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
            <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ height: hp('78%'), width: wp('90%'), backgroundColor: '#FFFFFF', borderRadius: 5 }}>
                    <View style={{ backgroundColor: '#2196F3', height: hp('24%'), borderTopLeftRadius: 5, borderTopRightRadius: 5,alignItems: 'center' }} >
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingVertical: hp('2%'), marginHorizontal: hp('2%') }}>
                            <Text style={{ color: '#FFF', fontSize: hp('2.2%'), fontWeight: "bold", textAlign: 'center', marginLeft: '2%' }}>
                                Clients Leave/Destination {'\n'} Counts of({allowableLeaves !==0? allowableLeaves.LeaveWeekRange.DateRange:""})
                            </Text>
                            <TouchableOpacity style={{ marginLeft:'6%' }} 
                                onPress={() => onClose()}>
                                <Image source={require('../../../../assets/images/close.png')}
                                    style={{ height: hp('4%'), width: wp('4%'), resizeMode: 'contain' }} />
                            </TouchableOpacity>
                        </View>
                        <View style={{ backgroundColor: '#FFFFFF', marginHorizontal: wp('2%') }}>
                            <View style={{ justifyContent: 'center', alignItems: 'center', paddingTop: hp('1%') }}>
                                <RadioForm
                                    radio_props={radio_props}
                                    initial={0}
                                    formHorizontal={true}
                                    labelHorizontal={true}
                                    buttonColor={'#2196f3'}
                                    onPress={(value) => handleChange(value)}
                                    buttonSize={7.5}
                                    labelStyle={{ marginRight: wp('4%') }}
                                />
                            </View>
                            <View style={{ backgroundColor: '#FFFFFF', flexDirection: 'row', paddingVertical: hp('1%'), marginHorizontal: wp('2%'), justifyContent: 'center', alignItems: 'center' }}>
                                <TouchableOpacity
                                    onPress={showLeaveTypeData}
                                    style={showLeaveType ? { backgroundColor: '#2196F3', paddingVertical: ("2%"), marginRight: wp('4%'), justifyContent: 'center', alignItems: 'center', paddingHorizontal: '4%' } :
                                        { backgroundColor: '#FFFFFF', paddingVertical: ("2%"), marginRight: wp('4%'), justifyContent: 'center', alignItems: 'center', paddingHorizontal: '4%', borderColor: '#2196F3', borderWidth: 1 }
                                    }>
                                    <Text style={showLeaveType ? { color: '#FFFFFF', fontSize: hp('1.9%') } : { color: '#2196F3', fontSize: hp('1.9%') }}>Leave Types</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={showDestinationTypeData}
                                    style={showDestinationType ? { backgroundColor: '#2196F3', paddingVertical: ("2%"), marginRight: wp('2%'), justifyContent: 'center', alignItems: 'center', paddingHorizontal: '4%' } :
                                        { backgroundColor: '#FFFFFF', paddingVertical: ("2%"), marginRight: wp('2%'), justifyContent: 'center', alignItems: 'center', paddingHorizontal: '4%', borderColor: '#2196F3', borderWidth: 1 }
                                    }
                                >
                                    <Text style={showDestinationType ? { color: '#FFFFFF', fontSize: hp('1.9%') } : { color: '#2196F3', fontSize: hp('1.9%') }}>Destination Types</Text>
                                </TouchableOpacity>
                            </View>


                        </View>
                    </View>
                    <View style={{ height: hp('45%'), margin: '1%' }}>
                        {count !== 0 ? <ScrollView>
                            {count.map((item, index) => {
                                return (
                                    <Card key={index}>
                                        <View style={{
                                            flexDirection: 'row',
                                            justifyContent: 'space-between',
                                            margin: "2%",


                                        }}>
                                            {showLeaveType ? <Text style={styles.textCardTitle}>Leave Type</Text> : <Text style={styles.textCardTitle}>ScheduleType</Text>}
                                            {showLeaveType ? <Text style={styles.textCardTitle}>{item.LeaveType}</Text> : <Text style={styles.textCardTitle}>{item.ScheduleType}</Text>}
                                        </View>



                                        <View style={styles.viewCardTitle}>
                                            <Text style={styles.textCardTitle}>Allowed</Text>
                                            <Text style={styles.textCardTitle}>
                                                {item.Allowed}
                                            </Text>
                                        </View>

                                        <View style={styles.viewCardTitle}>
                                            <Text style={styles.textCardTitle}>
                                                Actual Used
                                </Text>
                                            <Text style={styles.textCardTitle}>
                                                {item.ActualUsed}
                                            </Text>
                                        </View>

                                        <View style={styles.viewCardTitle}>
                                            <Text style={styles.textCardTitle}>
                                                Future Scheduled
                                </Text>
                                            <Text style={styles.textCardTitle}>
                                                {item.FutureScheduled}
                                            </Text>
                                        </View>
                                        <View style={styles.viewCardTitle}>
                                            <Text style={styles.textCardTitle}>
                                                Available
                                </Text>
                                            <Text style={styles.textCardTitle}>
                                                {item.Available}
                                            </Text>
                                        </View>

                                    </Card>
                                )
                            })}
                        </ScrollView> : null}
                    </View>
                    <View style={{ height: hp('9%'), backgroundColor: '#FFFFFF', alignItems: 'flex-end', justifyContent: 'center', borderTopWidth: 0.3, borderTopColor: '#D6D6D6' }}>
                        {/* <View style={{ height: 1, backgroundColor: 'lightgray', width: wp('85%') }}></View> */}
                        <TouchableOpacity
                            onPress={onClose}
                            style={{ height: '52%', width: '20%', backgroundColor: '#6C757D', alignItems: 'center', justifyContent: 'center', marginRight: '4%', borderRadius: 6, marginRight: wp('5%') }}>
                            <Text style={{ color: '#FFFFFF' }}>
                                Close
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );



}
export default ClientAllowLeavesModal;