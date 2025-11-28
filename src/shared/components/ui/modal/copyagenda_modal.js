import React, {Component} from 'react';
import {
  View,
  Modal,
  Text,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CalenderPicker from '../../functional/calender-picker';
import TimePicker from '../../functional/time-picker';
import moment from 'moment';
import {apiService} from '../../../../services/api.service';

export default class CopyAgendaRequestModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showScheduledDate: false,
      showScheduledTime: false,
      scheduledDate: {
        selectedDate: '',
        selectedDate_Date: '',
        selectedDate_Time: '',
      },
      isDatePickerVisible: false,
      isTimePickerVisible: false,
    };
  }
  update = selectedDate => {
    this.setState({
      scheduledDate: {
        selectedDate:
          Platform.OS === 'ios'
            ? new Date(selectedDate)
            : new Date(moment(selectedDate).utcOffset(0)),
        selectedDate_Date:
          Platform.OS === 'ios'
            ? new Date(selectedDate)
            : new Date(moment(selectedDate).utcOffset(0)),
        selectedDate_Time:
          Platform.OS === 'ios'
            ? new Date(selectedDate)
            : new Date(moment(selectedDate).utcOffset(0)),
      },
    });
  };
  componentDidMount() {
    this.update(this.props.scheduledDate);
  }
  // UNSAFE_componentWillReceiveProps(props){
  //   this.update(props.scheduledDate)
  // }
  setDateTime = pickerVisibility => {
    if (pickerVisibility === 'date') {
      this.setState({isDatePickerVisible: true, isTimePickerVisible: false});
    } else {
      this.setState({isTimePickerVisible: true, isDatePickerVisible: false});
    }
  };
  onCancel = () => {
    this.setState({isDatePickerVisible: false, isTimePickerVisible: false});
  };

  handleDateTimeControls = (dateTime, mode, name) => {
    const {scheduledDate} = this.state;
    if (mode == 'date') {
      this.setState({isDatePickerVisible: false, showScheduledDate: true});
    } else {
      this.setState({isTimePickerVisible: false, showScheduledTime: true});
    }
    var stateName = name.substr(0, name.indexOf('_'));
    scheduledDate[name] = dateTime;
    this.setState({scheduledDate});
    var date = new Date(this.state.scheduledDate[stateName + '_Date']);
    var time = new Date(this.state.scheduledDate[stateName + '_Time']);
    if (date && time) {
      date = new Date(date.setHours(time.getHours()));
      date = new Date(date.setMinutes(time.getMinutes()));
      scheduledDate[stateName] = date;
      this.setState({
        scheduledDate,
      });
    }
  };
  handleCopyAgendaRequest = () => {
    const {agendaId} = this.props;
    const {scheduledDate, showScheduledDate, showScheduledTime} = this.state;

    if (!agendaId || agendaId <= 0) return false;
    var todayDate = new Date();
    // Field validation

    if (!scheduledDate.selectedDate_Date) {
      alert(`Please select Date`);
      return false;
    } else if (!scheduledDate.selectedDate_Time) {
      alert(`Please select Time`);
      return false;
    } else if (moment(scheduledDate.selectedDate) <= todayDate) {
      // this.props.actions.showAlert({ message: `Date/Time should be greater than ${moment(todayDate).format('MM/DD/YYYY hh:mm A')}`, variant: 'error', vertical: "top", horizontal: "right" });
      alert(
        `Date/Time should be greater than ${moment(todayDate).format(
          'MM/DD/YYYY hh:mm A',
        )}`,
      );
      return false;
    }

    this.ValidateClientLeaveRequest(agendaId);
  };

  ValidateClientLeaveRequest = leaveId => {
    apiService
      .post('GETVALIDATIONCOPYAGENDA', {
        LeaveId: leaveId,
      })
      .then(
        response => {
          if (response.data.Success) {
            if (response.data.Message) {
              alert(response.data.Message);
            } else {
              const {agendasource} = this.props;
              const {scheduledDate} = this.state;
              // history.push(`/Agenda/Add_Agenda?AgendaId=${leaveId}&DateTime=${moment(scheduledDate.selectedDate).format('MM/DD/YYYY hh:mm A')}&AgendaSource=${agendasource}&Action=CopyAgenda`);
              // this.props.navigation.navigate("AddAgenda",{AgendaId:leaveId,DateTime:moment(scheduledDate.selectedDate).format('MM/DD/YYYY hh:mm A'),AgendaSource:agendasource,Action:"CopyAgenda"})
              this.props.onClose();
              this.props.navigation.navigate('AddAgenda', {
                editAgndaData: leaveId,
                selectDate: moment(scheduledDate.selectedDate).format(
                  'MM/DD/YYYY hh:mm A',
                ),
                AgendaSource: agendasource,
                action: 'CopyAgenda',
                StepCount: 'Step 11',
                selectDateTime: scheduledDate.selectedDate,
              });
            }
          }
        },
        error => {
          alert(error);
        },
      );
  };
  render() {
    const {showModal, onClose} = this.props;
    const {
      isDatePickerVisible,
      isTimePickerVisible,
      selectedDate_Date,
      showScheduledDate,
      showScheduledTime,
      selectedDate_Time,
      scheduledDate,
    } = this.state;
    var selectedDateTime =
      Platform.OS === 'ios'
        ? moment(scheduledDate.selectedDate_Time).format('hh:mm a')
        : moment(scheduledDate.selectedDate_Time).format('hh:mm a');

    return (
      <Modal visible={showModal} transparent={true}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.3)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              height: hp('35%'),
              width: wp('90%'),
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
                Copy Agenda Request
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
            {/* <View style={{ height: hp('55.5%'), backgroundColor: 'transparent', paddingVertical: '1%' }}> */}
            <View
              style={{
                height: hp('16%'),
                backgroundColor: '#FFFFFF',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              {/* <Text style={{ fontWeight: 'bold', marginTop: '3%' }}>What date are you leaving this center?</Text> */}
              <TouchableOpacity
                style={{
                  height: hp('4%'),
                  width: '90%',
                  justifyContent: 'center',
                  marginTop: '3%',
                  borderColor: '#000',
                  borderWidth: 0.3,
                }}
                onPress={() => this.setDateTime('date')}>
                {!scheduledDate.selectedDate_Date ? (
                  <Text style={{fontSize: hp('1.8%'), paddingLeft: '5%'}}>
                    Select Date here{' '}
                  </Text>
                ) : (
                  <Text style={{fontSize: hp('1.8%'), paddingLeft: '5%'}}>
                    {moment(scheduledDate.selectedDate_Date).format(
                      'MM/DD/YYYY',
                    )}{' '}
                  </Text>
                )}
                <CalenderPicker
                  isDateVisible={isDatePickerVisible}
                  mode={'date'}
                  date={new Date(scheduledDate.selectedDate_Date)}
                  minimumDate={new Date()}
                  maximumDate={moment(new Date())
                    .add(30, 'd')
                    .toDate()
                    .setHours(23, 59, 59, 999)}
                  handleDateConfirm={date =>
                    this.handleDateTimeControls(
                      date,
                      'date',
                      'selectedDate_Date',
                    )
                  }
                  onCancel={this.onCancel}
                />
              </TouchableOpacity>

              {/* <Text style={{ fontWeight: 'bold', marginTop: '3%' }}>What time are you leaving this center?</Text>  */}
              <TouchableOpacity
                style={{
                  height: hp('4%'),
                  width: '90%',
                  justifyContent: 'center',
                  backgroundColor: 'transparent',
                  marginTop: '3%',
                  borderWidth: 0.3,
                  borderColor: '#000',
                }}
                onPress={() => this.setDateTime('time')}>
                {!scheduledDate.selectedDate_Time ? (
                  <Text style={{fontSize: hp('1.8%'), paddingLeft: '5%'}}>
                    Select Time
                  </Text>
                ) : (
                  <Text style={{fontSize: hp('1.8%'), paddingLeft: '5%'}}>
                    {selectedDateTime}
                  </Text>
                )}
                <TimePicker
                  isTimeVisible={isTimePickerVisible}
                  CurrentTimeValue={new Date(scheduledDate.selectedDate_Time)}
                  mode={'time'}
                  handleTimeConfirm={time =>
                    this.handleDateTimeControls(
                      time,
                      'time',
                      'selectedDate_Time',
                    )
                  }
                  onCancel={this.onCancel}
                />
              </TouchableOpacity>
            </View>
            {/* </View> */}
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
                onPress={this.handleCopyAgendaRequest}
                style={{
                  height: '52%',
                  width: '40%',
                  backgroundColor: '#2196F3',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '7%',
                  borderRadius: 6,
                }}>
                <Text style={{fontSize: hp('2%'), color: '#FFFFFF'}}>
                  Copy Agenda
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }
}
