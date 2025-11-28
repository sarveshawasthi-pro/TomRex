import React, {Component, createRef} from 'react';
import {
  View,
  Text,
  Image,
  Alert,
  Modal,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Platform,
  BackHandler,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Header from '../../shared/components/ui/header';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {StepperContainer, StepView} from 'react-native-jump-stepper';
import {apiService} from '../../services/api.service';
import CalenderPicker from '../../shared/components/functional/calender-picker';
import TimePicker from '../../shared/components/functional/time-picker';
import DropDownModal from '../../shared/components/ui/modal/add-agenda-dropdown-modal';
import VehicleModal from '../../shared/components/ui/modal/add-agenda-vehicle-modal';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {AppStorage} from '../../services/async-storage';
import ClientAllowLeavesModal from '../../shared/components/ui/modal/clientallowleaves-modal';
import ApiLoader from '../../shared/components/ui/api-loader';
import FlashMessage from 'react-native-flash-message';
import {showMessage, hideMessage} from 'react-native-flash-message';
import moment from 'moment';
import FormatDateTime from '../../shared/components/functional/date-time-formatter';
import {styles} from '../../assets/global-css/add-agenda';
import {Images} from '../../assets/Images';
var schdeuleDepart = new Date();
schdeuleDepart.setHours(schdeuleDepart.getHours() + 1);
schdeuleDepart.setMinutes(0, 0, 0);

export default class AddAgenda extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.touchableInactive = false;
    this.state = {
      ClientId: '',
      IsStaffLogin: '',
      LeaveId: '',
      AgendaSource: '',
      selectDate: '',
      auth: {},
      showDestinationDetail: false,
      showInterimDestinationDetail: false,
      isDatePickerVisible: false,
      isTimePickerVisible: false,
      showDepartureDate: false,
      showDepartureTime: false,
      showReturnDate: false,
      showReturnTime: false,
      selectedDateArriving: false,
      selectedTimeArriving: false,
      selectedDateLeaving: false,
      selectedTimeLeaving: false,
      CurrentDateValue: new Date(),
      globalCodes: [],
      destinationDetails: [], //Destination
      destinationData: [],
      vehicledetails: [], //step-3-Vehicle
      vehicleData: [],
      driverdetails: [], //step-3-Driver
      driverData: [],
      driverReturnValue: '',
      showDropdownModal: false, //DropDown-Modal
      showDestinationModal: false,
      showDepartVehicleDetail: false,
      showVehicleModal: false,
      showDriverModal: false,
      agendaPurpose: [], //Step-1
      destinationType: [], //Step-2
      transportationMode: [],
      destinationAddress: [],
      leavedata: {
        Id: -1,
        leave_type: -1,
        leave_typeText: '',
        scheduledDeparture: schdeuleDepart,
        scheduledDeparture_Date: schdeuleDepart,
        scheduledDeparture_Time: schdeuleDepart,
        departTravelTime: 0,
        clientLeaveSchedules: [
          {
            id: -1,
            scheduleType: -1,
            scheduleTypeText: '',
            destination: -1,
            destinationText: '',
            destinationAddress: '',
            startDate: '',
            startDate_Date: '',
            startDate_Time: '',
            endDate: '',
            endDate_Date: '',
            endDate_Time: '',
            comments: '',
          },
        ],
        departTransMode: -1,
        departTransModeText: '',
        departTransDriver: -1,
        departTransDriverText: '',
        departTransVehicle: -1,
        departTransVehicleText: ' ',
        returnTransMode: -1,
        returnTransModeText: '',
        returnTransDriver: -1,
        returnTransDriverText: '',
        returnTransVehicle: -1,
        returnTransVehicleText: ' ',
        scheduledReturn: '',
        scheduledReturn_Date: '',
        scheduledReturn_Time: '',
        returnTravelTime: '',
        comments: '',
      },

      phaseRestrictions: {},
      scheduleRestrictions: {},
      showModal: false,
      modalaction: '',
      modalscheduledata: {
        id: -1,
        scheduleType: -1,
        scheduleTypeText: '',
        destination: -1,
        destinationText: '',
        destinationAddress: '',
        startDate: '',
        startDate_Date: '',
        startDate_Time: '',
        endDate: '',
        endDate_Date: '',
        endDate_Time: '',
        comments: '',
        interimTransMode: -1,
        interimTransModeText: '',
        interimTransDriver: -1,
        interimTransDriverText: '',
        interimTransVehicle: -1,
        interimTransVehicleText: '',
        interimTravelTime: 0,
      },
      showInterimStartDate: false,
      showInterimStartTime: false,
      showInterimEndDate: false,
      showInterimEndTime: false,
      returnVehicleDetail: false,
      showAlert: false,
      alertMessage: '',
      showModalAudit: false,
      isLoading: false,
      stepJump: '',
      clientLeaveData: {},
    };
  }

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };

  //Called to fetch initial data
  componentDidMount = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({
      ClientId: respo_storage.data.ClientId,
      IsStaffLogin: respo_storage.data.IsStaffLogin,
      auth: respo_storage.data,
      stepJump: 'AddAgnda',
    });
    this.toggleLoader(true);
    this.getGlobalCodes();
    this.getVehicleDetails();
    this.getDriverDetails();
    console.log('route param is here', this.props.route.params);
    let editData = this.props.route.params.editAgndaData;
    console.log('editData is here', editData);
    let selectDate = this.props.route.params.selectDate;
    if (editData !== '') {
      let action = this.props.route.params.action;
      if (action == 'CopyAgenda') {
        let AgendaId = this.props.route.params.editAgndaData; //AgendaId for - copy
        let selectDate = this.props.route.params.selectDate; //DateTime for - copy
        let AgendaSource = this.props.route.params.AgendaSource;
        console.log('AgendaSource', AgendaSource);
        this.setState({
          LeaveId: AgendaId,
          AgendaSource: AgendaSource,
          stepJump: 'CopyAgenda',
        });
        this.getClientLeave(selectDate);
      } else {
        this.setState({
          LeaveId: editData.Id,
          AgendaSource: editData.AgendaSource,
          stepJump: 'EditAgenda',
        });
        this.getClientLeave(selectDate);
      }
    }
  };

  //For edit and Copy Agenda
  getClientLeave = (selectDate) => {
    console.log('you are here in getClientleave data');
    let data = {
      LeaveId: this.state.LeaveId,
      AgendaSource: this.state.AgendaSource,
    };
    let action = this.props.route.params.action;
    let copyagendaDateTime = this.props.route?.params?.selectDateTime;
    apiService.post('GETCLIENTLEAVEWITHSCHEDULES', data).then(
      (response) => {
        console.log('client response is hereeeeeeeeeeeeeee', response);
        if (response.status == 200) {
          const {clientLeave, clientLeaveSchedules} = response.data;
          this.setState({clientLeaveData: clientLeave});
          let modalscheduledata = [];
          let leavedata = {...this.state.leavedata};
          console.log('clientLeave', clientLeave);
          if (clientLeave) {
            if (clientLeaveSchedules?.length > 0) {
              clientLeaveSchedules.map((item, key) => {
                modalscheduledata[key] = {
                  id: item.Id,
                  scheduleType: item.ScheduleTypeId ? item.ScheduleTypeId : -1,
                  scheduleTypeText: item.ScheduleType,
                  destination: item.DestinationId ? item.DestinationId : -1,
                  destinationText: item.Destination,
                  destinationAddress: item.Address,
                  startDate:
                    Platform.OS === 'ios'
                      ? new Date(item.StartDate)
                      : new Date(moment(item.StartDate).utcOffset(0)),
                  startDate_Date:
                    Platform.OS === 'ios'
                      ? new Date(item.StartDate)
                      : new Date(moment(item.StartDate).utcOffset(0)),
                  startDate_Time:
                    Platform.OS === 'ios'
                      ? new Date(item.StartDate)
                      : new Date(moment(item.StartDate).utcOffset(0)),
                  endDate:
                    Platform.OS === 'ios'
                      ? new Date(item.EndDate)
                      : new Date(moment(item.EndDate).utcOffset(0)),
                  endDate_Date:
                    Platform.OS === 'ios'
                      ? new Date(item.EndDate)
                      : new Date(moment(item.EndDate).utcOffset(0)),
                  endDate_Time:
                    Platform.OS === 'ios'
                      ? new Date(item.EndDate)
                      : new Date(moment(item.EndDate).utcOffset(0)),
                  comments:
                    this.state.stepJump === 'CopyAgenda' ? '' : item.Comments,
                };

                if (item.ReturnsToCenter === 'N') {
                  modalscheduledata[key].interimTransMode =
                    item.InterimTransMode ? item.InterimTransMode : -1;
                  modalscheduledata[key].interimTransModeText = item.TransMode
                    ? item.TransMode
                    : '';
                  modalscheduledata[key].interimTransDriver =
                    item.InterimTransDriver ? item.InterimTransDriver : -1;
                  modalscheduledata[key].interimTransDriverText =
                    item.TransDriver ? item.TransDriver : '';
                  modalscheduledata[key].interimTransVehicle =
                    item.InterimTransVehicle ? item.InterimTransVehicle : -1;
                  modalscheduledata[key].interimTransVehicleText = item.Vehicle
                    ? item.Vehicle
                    : '';
                  modalscheduledata[key].interimTravelTime = item.TravelTime
                    ? item.TravelTime
                    : -1;
                }
                return null;
              });
            }
            leavedata = {
              id: this.state.LeaveId,
              leave_type: clientLeave.LeaveType ? clientLeave.LeaveType : -1,
              leave_typeText: clientLeave.LeaveTypeDescription,
              scheduledDeparture:
                Platform.OS === 'ios'
                  ? new Date(clientLeave.ScheduledDeparture)
                  : new Date(
                      moment(clientLeave.ScheduledDeparture).utcOffset(0),
                    ),
              scheduledDeparture_Date:
                Platform.OS === 'ios'
                  ? new Date(clientLeave.ScheduledDeparture)
                  : new Date(
                      moment(clientLeave.ScheduledDeparture).utcOffset(0),
                    ),
              scheduledDeparture_Time:
                Platform.OS === 'ios'
                  ? new Date(clientLeave.ScheduledDeparture)
                  : new Date(
                      moment(clientLeave.ScheduledDeparture).utcOffset(0),
                    ),
              departTravelTime: clientLeave.DepartTravelTime,
              clientLeaveSchedules: modalscheduledata,
              departTransMode: clientLeave.DepartTransMode
                ? clientLeave.DepartTransMode
                : -1,
              departTransModeText: clientLeave.DepartTransModeDetailsDescription
                ? clientLeave.DepartTransModeDetailsDescription
                : '',
              departTransDriver: clientLeave.DepartTransDriver
                ? clientLeave.DepartTransDriver
                : -1,
              departTransDriverText: clientLeave.DepartTransDriverName
                ? clientLeave.DepartTransDriverName
                : '',
              departTransVehicle: clientLeave.DepartTransVehicle
                ? clientLeave.DepartTransVehicle
                : -1,
              departTransVehicleText:
                clientLeave.DepartTransportVehicleDescription !== ''
                  ? clientLeave.DepartTransportVehicleDescription
                  : '',
              returnTransMode: clientLeave.ReturnTransMode
                ? clientLeave.ReturnTransMode
                : -1,
              returnTransModeText: clientLeave.ReturnTransModeDetailsDescription
                ? clientLeave.ReturnTransModeDetailsDescription
                : '',
              returnTransDriverText: clientLeave.ReturnTransDriverName
                ? clientLeave.ReturnTransDriverName
                : '',
              returnTransDriver: clientLeave.ReturnTransDriver
                ? clientLeave.ReturnTransDriver
                : -1,
              returnTransVehicleText:
                clientLeave.ReturnTransportVehicleDescription !== ''
                  ? clientLeave.ReturnTransportVehicleDescription
                  : '',
              returnTransVehicle: clientLeave.ReturnTransVehicle
                ? clientLeave.ReturnTransVehicle
                : -1,
              scheduledReturn:
                Platform.OS === 'ios'
                  ? new Date(clientLeave.ScheduledReturn)
                  : new Date(moment(clientLeave.ScheduledReturn).utcOffset(0)),
              scheduledReturn_Date:
                Platform.OS === 'ios'
                  ? new Date(clientLeave.ScheduledReturn)
                  : new Date(moment(clientLeave.ScheduledReturn).utcOffset(0)),
              scheduledReturn_Time:
                Platform.OS === 'ios'
                  ? new Date(clientLeave.ScheduledReturn)
                  : new Date(moment(clientLeave.ScheduledReturn).utcOffset(0)),
              returnTravelTime: clientLeave.ReturnTravelTime,
              comments:
                this.state.stepJump === 'CopyAgenda'
                  ? ''
                  : clientLeave.Comments,
            };
          }
          if (action === 'CopyAgenda') {
            if (copyagendaDateTime !== null) {
              let schedulestart = -1;
              let minutes = moment(copyagendaDateTime).diff(
                leavedata.scheduledDeparture,
                'minutes',
              );

              leavedata.id = 0;
              leavedata.scheduledDeparture = new Date(
                moment(leavedata.scheduledDeparture).add(minutes, 'm'),
              );
              leavedata.scheduledDeparture_Date = new Date(
                moment(leavedata.scheduledDeparture_Date).add(minutes, 'm'),
              );
              leavedata.scheduledDeparture_Time = new Date(
                moment(leavedata.scheduledDeparture_Time).add(minutes, 'm'),
              );
              leavedata.scheduledReturn = new Date(
                moment(leavedata.scheduledReturn).add(minutes, 'm'),
              );
              leavedata.scheduledReturn_Date = new Date(
                moment(leavedata.scheduledReturn_Date).add(minutes, 'm'),
              );
              leavedata.scheduledReturn_Time = new Date(
                moment(leavedata.scheduledReturn_Time).add(minutes, 'm'),
              );

              for (var i = 0; i < leavedata.clientLeaveSchedules.length; i++) {
                //schedule start date adjustment for copy agenda case
                leavedata.clientLeaveSchedules[i].id = 0;
                let startDate = new Date(
                  moment(leavedata.clientLeaveSchedules[i].startDate).add(
                    minutes,
                    'm',
                  ),
                );
                leavedata.clientLeaveSchedules[i].startDate = startDate;
                leavedata.clientLeaveSchedules[i].startDate_Date = startDate;
                leavedata.clientLeaveSchedules[i].startDate_Time = startDate;
                //schedule end date adjustment for copy agenda case
                let endDate = new Date(
                  moment(leavedata.clientLeaveSchedules[i].endDate).add(
                    minutes,
                    'm',
                  ),
                );
                leavedata.clientLeaveSchedules[i].endDate = endDate;
                leavedata.clientLeaveSchedules[i].endDate_Date = endDate;
                leavedata.clientLeaveSchedules[i].endDate_Time = endDate;

                if (i === 0) {
                  schedulestart = leavedata.scheduledDeparture;
                } else {
                  schedulestart = leavedata.clientLeaveSchedules[i - 1].endDate;
                  leavedata.clientLeaveSchedules[i - 1].interimTravelTime =
                    moment(leavedata.clientLeaveSchedules[i].startDate).diff(
                      schedulestart,
                      'minutes',
                    );
                }
              }
              leavedata.departTravelTime = moment(
                leavedata.clientLeaveSchedules[0].startDate,
              ).diff(leavedata.scheduledDeparture, 'minutes');
              leavedata.returnTravelTime = moment(
                leavedata.scheduledReturn,
              ).diff(
                leavedata.clientLeaveSchedules[
                  leavedata.clientLeaveSchedules.length - 1
                ].endDate,
                'minutes',
              );
            }
            this.setState({leavedata: leavedata});
          } else {
            this.setState({leavedata: leavedata});
          }
          if (this.state.leavedata.departTransModeText === 'Car') {
            this.setState({showDepartVehicleDetail: true});
          }

          if (this.state.leavedata.returnTransModeText === 'Car') {
            this.setState({returnVehicleDetail: true});
          }

          this.setState({
            showDepartureDate: true,
            showDepartureTime: true,
            selectedDateArriving: true,
            selectedTimeArriving: true,
            selectedDateLeaving: true,
            selectedTimeLeaving: true,
            showReturnDate: true,
            showReturnTime: true,
          });
          this.updatePhaseRestrictions();
          this.getScheduleResctrictions(
            this.state.leavedata.clientLeaveSchedules[0].scheduleType,
            this.state.leavedata.clientLeaveSchedules[0].scheduleTypeText,
            'leaveedit',
          );
          this.getDestinationDetails(
            this.state.leavedata.clientLeaveSchedules[0].scheduleTypeText,
            this.state.leavedata.clientLeaveSchedules[0].scheduleType,
            'Vertical',
          );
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

  //---calls to fetch data of globalcodes
  getGlobalCodes = () => {
    var requestdata = {
      CategoryName:
        'LeaveType,ScheduleType,DestinationType,TransportationMode,KioskLeaveRequestStatus',
      RecordDeleted: 'N',
    };
    apiService.post('GETGLOBALCODES', requestdata).then(
      (response) => {
        if (response.status == 200) {
          console.log('response.data.GlobalCode', response.data.GlobalCode);
          this.setState({globalCodes: response.data.GlobalCode});
          this.toggleLoader(false);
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

  getVehicleDetails = () => {
    const {ClientId} = this.state;
    apiService.post('GETVEHICLEDETAILS', {ClientId: ClientId}).then(
      (response) => {
        if (response.status == 200) {
          console.log(
            'response.data.VehicleDetails',
            response.data.VehicleDetails,
          );
          this.setState({vehicledetails: response.data.VehicleDetails});
          const {vehicledetails, vehicleData} = this.state;
          for (var i = 0; i < vehicledetails?.length; i++) {
            vehicleData.push({
              label: vehicledetails[i].VehicleDescription,
              value: vehicledetails[i],
            });
          }
          this.toggleLoader(false);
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

  getDriverDetails = () => {
    const {ClientId} = this.state;
    apiService.post('GETDRIVERDETAILS', {ClientId: ClientId}).then(
      (response) => {
        if (response.status == 200) {
          console.log('response.data.DriverDetail', response.data.DriverDetail);
          this.setState({driverdetails: response.data.DriverDetail});
          const {driverdetails, driverData} = this.state;
          for (var i = 0; i < driverdetails?.length; i++) {
            driverData.push({
              label: driverdetails[i].Name,
              value: driverdetails[i],
            });
          }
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

  updatePhaseRestrictions = async () => {
    try {
      const leavedata = this.state.leavedata;
      console.log('leavedata is here', leavedata);
      var requestdata = {
        ClientId: this.state.ClientId,
        LeaveType: Number(leavedata.leave_type),
        Date: moment(leavedata.scheduledDeparture).format('MM/DD/YYYY'),
      };
      const response = await apiService.postAsync(
        'GETLEAVEVALIDATIONCRITERIA',
        requestdata,
      );
      if (response.status == 200) {
        console.log(
          'response.data.LeaveValidationCriteria',
          response.data.LeaveValidationCriteria,
        );
        this.setState({
          phaseRestrictions: response.data.LeaveValidationCriteria,
        });
        const {phaseRestrictions} = this.state;
      }
    } catch (error) {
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
    }
  };

  getScheduleResctrictions = async (
    scheduletype,
    scheduleTypeText,
    invokedby,
  ) => {
    console.log(
      'scheduletype,scheduleTypeText,invokedby,',
      scheduletype,
      scheduleTypeText,
      invokedby,
    );
    const leavedata = this.state.leavedata;
    const modalscheduledata = this.state.modalscheduledata;
    let tempflag = true;
    let scheduletypecount = 0;
    leavedata.clientLeaveSchedules.map((item, key) => {
      console.log('scheduleType', item.scheduleType);
      if (Number(scheduletype) === Number(item.scheduleType)) {
        scheduletypecount++;
      }
      return null;
    });

    var requestdata = {
      ClientId: this.state.ClientId,
      ScheduleType: Number(scheduletype),
      Date: moment(leavedata.scheduledDeparture).format('MM/DD/YYYY'),
    };
    this.toggleLoader(true);
    const response = await apiService.postAsync(
      'GETSCHEDULEPHASERESTRICTIONCRITERIAS',
      requestdata,
    );

    try {
      if (response.status == 200) {
        this.setState({
          scheduleRestrictions: response.data.SchedulePhaseRestictionCriteria,
        });
        this.toggleLoader(false);
        if (invokedby === 'leavewizard' || invokedby === 'schedulemodal') {
          const {scheduleRestrictions} = this.state;
          if (invokedby === 'leavewizard') {
            if (scheduleRestrictions.IsFull === true) {
              alert(
                `You have already requested the maximum weekly number of trips to ${scheduleTypeText} destination.`,
              );
              leavedata.clientLeaveSchedules[0].scheduleType = -1;
              leavedata.clientLeaveSchedules[0].scheduleTypeText = '';
              leavedata.clientLeaveSchedules[0].destination = -1;
              leavedata.clientLeaveSchedules[0].destinationText = '';
              leavedata.clientLeaveSchedules[0].destinationAddress = '';

              this.setState({leavedata: leavedata});
              tempflag = false;
              return false;
            }
            if (scheduleRestrictions.IsMonthlyFull === true) {
              alert(
                `You have already requested the maximum monthly number of trips to ${scheduleTypeText} destination.`,
              );
              leavedata.clientLeaveSchedules[0].scheduleType = -1;
              leavedata.clientLeaveSchedules[0].scheduleTypeText = '';
              leavedata.clientLeaveSchedules[0].destination = -1;
              leavedata.clientLeaveSchedules[0].destinationText = '';
              leavedata.clientLeaveSchedules[0].destinationAddress = '';
              this.setState({
                leavedata: leavedata,
              });
              tempflag = false;
              return false;
            }
            return tempflag;
          } else if (invokedby === 'schedulemodal') {
            if (
              scheduleRestrictions.IsFull === true ||
              scheduleRestrictions.RunningCount + scheduletypecount >
                scheduleRestrictions.WeeklyCount
            ) {
              alert(
                `You have already requested the maximum weekly number of trips to ${scheduleTypeText} destination.`,
              );
              //         this.props.actions.showAlert({ message: `You have already requested the maximum weekly number of trips to ${scheduleTypeText} destination.`, variant: 'error', vertical: "top", horizontal: "right" });
              modalscheduledata.scheduleType = -1;
              modalscheduledata.scheduleTypeText = '';
              modalscheduledata.destination = -1;
              modalscheduledata.destinationText = '';
              modalscheduledata.destinationAddress = '';
              this.setState({modalscheduledata});
              tempflag = false;
              return false;
            }
            if (
              scheduleRestrictions.IsMonthlyFull === true ||
              scheduleRestrictions.MonthlyRunningCount + scheduletypecount >
                scheduleRestrictions.MonthlyCount
            ) {
              alert(
                `You have already requested the maximum monthly number of trips to ${scheduleTypeText} destination.`,
              );
              //   this.props.actions.showAlert({ message: `You have already requested the maximum monthly number of trips to ${scheduleTypeText} destination.`, variant: 'error', vertical: "top", horizontal: "right" });
              modalscheduledata.scheduleType = -1;
              modalscheduledata.scheduleTypeText = '';
              modalscheduledata.destination = -1;
              modalscheduledata.destinationText = '';
              modalscheduledata.destinationAddress = '';
              this.setState({modalscheduledata});
              tempflag = false;
              return false;
            }
            return tempflag;
          }
          return tempflag;
        }
      }
    } catch (error) {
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
      this.setState({scheduleRestrictions: {}});
      tempflag = false;
    }
    return tempflag;
  };

  getDestinationDetails = (
    scheduleType,
    scheduleTypeId,
    modalType,
    Category,
  ) => {
    var self = this;
    const {leavedata, modalscheduledata, destinationAddress} = {...this.state};
    apiService
      .post('GETDESTINATIONS', {
        ClientId: this.state.ClientId,
        ScheduleType: scheduleType,
        ScheduleTypeId: scheduleTypeId,
      })
      .then(
        async (response) => {
          if (response.status == 200) {
            let destination = response.data.Destinations;
            this.setState({destinationDetails: destination});

            if (modalType == 'Vertical') {
              if (this.state.destinationDetails.length == 1) {
                leavedata.clientLeaveSchedules[0].destination =
                  destination[0].Key;
                leavedata.clientLeaveSchedules[0].destinationText =
                  destination[0].Value;
                this.setState({
                  leavedata,
                });
                if (leavedata.clientLeaveSchedules[0].destination) {
                  this.getDestinationAddress(
                    leavedata.clientLeaveSchedules[0].destination,
                    -2,
                    null,
                    'Vertical',
                    scheduleType,
                    scheduleTypeId,
                  );
                }
              }
              this.setState({showDestinationDetail: true});
            } else if (modalType == 'Horizon') {
              if (Category) {
                modalscheduledata['scheduleType'] = Category.Id;
                modalscheduledata['scheduleTypeText'] = Category.FriendlyName;
              } else {
                modalscheduledata['scheduleType'] = scheduleTypeId;
                modalscheduledata['scheduleTypeText'] = scheduleType;
              }
              if (this.state.destinationDetails.length == 1) {
                modalscheduledata.destination = destination[0].Key;
                modalscheduledata.destinationText = destination[0].Value;
                // modalscheduledata.destinationAddress=destinationAddress[0].Value
                this.setState({
                  modalscheduledata,
                });

                if (modalscheduledata.destination) {
                  this.getDestinationAddress(
                    modalscheduledata.destination,
                    -2,
                    null,
                    'Horizon',
                    scheduleType,
                    scheduleTypeId,
                  );
                }
              }

              this.setState({
                showInterimDestinationDetail: true,
              });
            }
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

  getDestinationAddress = (
    destinationId,
    destinationIndex,
    index,
    modalType,
    scheduleType,
    scheduleTypeId,
  ) => {
    const {leavedata} = {...this.state.leavedata};
    this.toggleLoader(true);
    apiService
      .post('GETDESTINATIONADDRESS', {
        ClientId: this.state.ClientId,
        DestinationId: destinationId,
        ScheduleType: scheduleType,
        ScheduleTypeId: scheduleTypeId,
      })
      .then(
        (response) => {
          if (response.status == 200) {
            this.toggleLoader(false);
            const destAddress = response.data.DestinationAddreses;
            if (destinationIndex > -1) {
              if (modalType === 'Vertical') {
                const {leavedata} = this.state;
                leavedata.clientLeaveSchedules[index].destinationAddress =
                  destAddress[0].Value;
                this.setState({leavedata});
              } else if (modalType === 'Horizon') {
                const modalscheduledata = {...this.state.modalscheduledata};
                modalscheduledata.destinationAddress = destAddress[0].Value;
                this.setState({modalscheduledata});
              }
            } else if (destinationIndex === -2) {
              if (modalType === 'Vertical') {
                const {leavedata} = this.state;
                leavedata.clientLeaveSchedules[0].destinationAddress =
                  destAddress[0].Value;
                this.setState({leavedata});
              } else if (modalType === 'Horizon') {
                const modalscheduledata = {...this.state.modalscheduledata};
                modalscheduledata.destinationAddress = destAddress[0].Value;
                this.setState({modalscheduledata});
              }
            }
          }
        },
        (error) => {
          if (error) {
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
          }
        },
      );
  };

  UNSAFE_componentWillMount() {
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackButtonClick,
    );
  }

  componentWillUnmount() {
    this.backHandler?.remove();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }

  //show Date And Time Modal-
  setDateTime = (pickerVisibility) => {
    if (pickerVisibility == 'date') {
      this.setState({isDatePickerVisible: true, isTimePickerVisible: false});
    } else {
      this.setState({isTimePickerVisible: true, isDatePickerVisible: false});
    }
  };

  // Date and Time Picker Function
  handleDateConfirm = (dateTime, mode, name) => {
    const {leavedata} = this.state;
    var stateName = name.substr(0, name.indexOf('_'));
    leavedata[name] = dateTime;
    if (mode == 'date') {
      if (name == 'scheduledDeparture_Date') {
        this.setState({showDepartureDate: true, isDatePickerVisible: false});
      } else if (name == 'scheduledReturn_Date') {
        this.setState({showReturnDate: true, isDatePickerVisible: false});
      }
      var date = new Date(leavedata[stateName + '_Date']);
      var time = new Date(leavedata[stateName + '_Time']);
    } else {
      if (name == 'scheduledDeparture_Time') {
        this.setState({showDepartureTime: true, isTimePickerVisible: false});
      } else if (name == 'scheduledReturn_Time') {
        this.setState({showReturnTime: true, isTimePickerVisible: false});
      }
      var time = new Date(leavedata[stateName + '_Time']);
      var date = new Date(leavedata[stateName + '_Date']);
    }
    if (date && time) {
      date = new Date(date.setHours(time.getHours()));
      date = new Date(date.setMinutes(time.getMinutes()));
      leavedata[stateName] = date;
    }
    this.setState({leavedata: leavedata});
  };

  handleScheduleDateTimeControls = (dateTime, mode, name, index) => {
    const {leavedata} = this.state;
    var stateName = name.substr(0, name.indexOf('_'));
    leavedata.clientLeaveSchedules[index][name] = dateTime;
    if (mode == 'date') {
      if (name == 'startDate_Date') {
        this.setState({selectedDateArriving: true, isDatePickerVisible: false});
      } else if (name == 'endDate_Date')
        this.setState({selectedDateLeaving: true, isDatePickerVisible: false});
    } else {
      if (name == 'startDate_Time') {
        this.setState({selectedTimeArriving: true, isTimePickerVisible: false});
      } else if (name == 'endDate_Time')
        this.setState({selectedTimeLeaving: true, isTimePickerVisible: false});
    }
    var date = new Date(
      leavedata.clientLeaveSchedules[index][stateName + '_Date'],
    );
    var time = new Date(
      leavedata.clientLeaveSchedules[index][stateName + '_Time'],
    );
    this.setState({isDatePickerVisible: false, isTimePickerVisible: false});
    if (date && time) {
      date = new Date(date.setHours(time.getHours()));
      date = new Date(date.setMinutes(time.getMinutes()));
      leavedata.clientLeaveSchedules[index][stateName] = date;
    }
    this.setState({leavedata: leavedata});
  };

  onCancel = () => {
    this.setState({isDatePickerVisible: false, isTimePickerVisible: false});
  };

  //Close-Modals
  hideAddAgendaModal = () => {
    const {
      agendaPurpose,
      destinationType,
      transportationMode,
      destinationData,
    } = this.state;
    this.toggleLoader(false);
    this.setState({
      showDropdownModal: false,
      showVehicleModal: false,
      showDriverModal: false,
      showDestinationModal: false,
    });
    agendaPurpose.length = 0;
    destinationType.length = 0;
    transportationMode.length = 0;
    destinationData.length = 0;
  };

  //step-1
  agendaPurpose = () => {
    const {globalCodes, agendaPurpose} = this.state;
    let friendlyName = globalCodes.filter(
      (x) =>
        x.CategoryName === 'LeaveType' &&
        x.CodeName !== 'Meeting' &&
        x.CodeName !== 'Treatment',
    );

    for (var i = 0; i < friendlyName.length; i++) {
      agendaPurpose.push({
        label: friendlyName[i].FriendlyName,
        value: friendlyName[i],
      });
    }
    this.setState({showDropdownModal: true});
  };

  selectedDropdownValue = async (Category, name, index) => {
    console.log('Category, name, index', Category, name, index);
    const {leavedata} = this.state;
    if (Category.CategoryName == 'LeaveType') {
      leavedata.leave_type = Category.Id;
      leavedata.leave_typeText = Category.FriendlyName;
      this.updatePhaseRestrictions();
    } else if (
      Category.CategoryName == 'ScheduleType' ||
      Category.CategoryName === 'DestinationType'
    ) {
      let scheduleType = Category.Id;
      let scheduleTypeText = Category.FriendlyName;
      leavedata.clientLeaveSchedules[index].scheduleType = scheduleType;
      leavedata.clientLeaveSchedules[index].scheduleTypeText = scheduleTypeText;
      leavedata.clientLeaveSchedules[index].destination = null;
      leavedata.clientLeaveSchedules[index].destinationText = '';
      leavedata.clientLeaveSchedules[index].destinationAddress = '';
      this.toggleLoader(true);
      let isProceed = await this.getScheduleResctrictions(
        scheduleType,
        scheduleTypeText,
        'leavewizard',
      );
      if (!isProceed) {
        const {destinationDetails} = this.state;
        destinationDetails.length = 0;
        return false;
      } else {
        this.getDestinationDetails(scheduleTypeText, scheduleType, 'Vertical');
      }
    } else if (Category.CategoryName == 'TransportationMode') {
      if (name == 'departTransMode') {
        this.setState({showDepartVehicleDetail: true});
        leavedata.departTransMode = Category.Id;
        leavedata.departTransModeText = Category.FriendlyName;
        if (Category.FriendlyName !== 'Car') {
          leavedata.departTransDriver = -1;
          leavedata.departTransDriverText = '';
          leavedata.departTransVehicle = -1;
          leavedata.departTransVehicleText = '';
          this.setState({showDepartVehicleDetail: false});
        }
      } else if (name == 'returnTransMode') {
        this.setState({returnVehicleDetail: true});
        leavedata.returnTransMode = Category.Id;
        leavedata.returnTransModeText = Category.FriendlyName;
        if (Category.FriendlyName !== 'Car') {
          leavedata.returnTransDriver = -1;
          leavedata.returnTransDriverText = '';
          leavedata.returnTransVehicle = -1;
          leavedata.returnTransVehicleText = '';
          this.setState({returnVehicleDetail: false});
        }
      }
    }
    this.setState({leavedata: leavedata});
  };

  //step-2
  destinationType = () => {
    const {globalCodes, destinationType} = this.state;
    let friendlyName = globalCodes.filter(
      (x) =>
        (x.CategoryName === 'ScheduleType' ||
          x.CategoryName === 'DestinationType') &&
        !(x.CategoryName === 'ScheduleType' && x.CodeName === 'Other') &&
        x.CodeName !== 'Meeting' &&
        x.CodeName !== 'Treatment',
    );
    for (var i = 0; i < friendlyName.length; i++) {
      destinationType.push({
        label: friendlyName[i].FriendlyName,
        value: friendlyName[i],
      });
    }
    this.setState({showDropdownModal: true});
  };

  Destination = () => {
    this.toggleLoader(true);
    const {destinationDetails, destinationData} = this.state;
    for (var i = 0; i < destinationDetails.length; i++) {
      destinationData.push({
        label: destinationDetails[i].Value,
        value: destinationDetails[i],
      });
    }
    if (destinationData) {
      this.toggleLoader(false);
      this.setState({showDestinationModal: true});
    }
  };

  selectDestination = async (destination, index) => {
    const {leavedata, destinationDetails, destinationAddress} = this.state;

    let destinationindex = destinationDetails.findIndex(
      (data) => data.Value === destination.Value,
    );
    let destinationId = destination.Key;
    let destinationName = destination.Value;

    if (destinationindex > -1) {
      leavedata.clientLeaveSchedules[index].destination = destinationId;
      leavedata.clientLeaveSchedules[index].destinationText = destinationName;

      this.setState({leavedata});
      if (leavedata.clientLeaveSchedules[index].destination) {
        this.getDestinationAddress(
          leavedata.clientLeaveSchedules[index].destination,
          destinationindex,
          index,
          'Vertical',
          leavedata.clientLeaveSchedules[index].scheduleTypeText,
          leavedata.clientLeaveSchedules[index].scheduleType,
        );
      }
    } else {
      leavedata.clientLeaveSchedules[index].destination = null;
      leavedata.clientLeaveSchedules[index].destinationText = '';
      leavedata.clientLeaveSchedules[index].destinationAddress = '';
      this.setState({leavedata});
    }
  };
  //done-step-2
  clearDestination = (index) => {
    const {leavedata} = this.state;
    leavedata.clientLeaveSchedules[index].destination = null;
    leavedata.clientLeaveSchedules[index].destinationText = '';
    leavedata.clientLeaveSchedules[index].destinationAddress = '';

    this.setState({leavedata: leavedata});
  };
  //step-3 -transportation-Mode
  transportationMode = () => {
    const {globalCodes, transportationMode} = this.state;
    let friendlyName = globalCodes.filter(
      (x) => x.CategoryName === 'TransportationMode',
    );
    for (var i = 0; i < friendlyName.length; i++) {
      transportationMode.push({
        label: friendlyName[i].FriendlyName,
        value: friendlyName[i],
      });
    }
    this.setState({showDropdownModal: true});
  };

  //transp-Vehicle-Dropdown-Modal  -step-3
  transportationVehicle = () => {
    this.setState({showVehicleModal: true});
  };

  selectVehicle = (vehicle, name) => {
    const {leavedata, modalscheduledata} = this.state;
    if (name == 'departTransVehicle') {
      leavedata.departTransVehicle = vehicle.Id;
      let vehicleText = {
        ...leavedata,
        departTransVehicleText: vehicle.VehicleDescription,
      };
      this.setState({leavedata: vehicleText});
    } else if (name == 'interimTransVehicle') {
      modalscheduledata.interimTransVehicle = vehicle.Id;
      let vehicleText = {
        ...modalscheduledata,
        interimTransVehicleText: vehicle.VehicleDescription,
      };
      this.setState({modalscheduledata: vehicleText});
    } else if (name == 'returnTransVehicle') {
      leavedata.returnTransVehicle = vehicle.Id;
      let vehicleText = {
        ...leavedata,
        returnTransVehicleText: vehicle.VehicleDescription,
      };
      this.setState({leavedata: vehicleText});
    }
  };
  //transp-Driver-Dropdown-Modal
  transportationDriver = () => {
    this.setState({showDriverModal: true});
  };

  selectDriver = (driver, name) => {
    const {leavedata, modalscheduledata} = this.state;
    if (name == 'departTransDriver') {
      leavedata.departTransDriver = driver.Id;
      let driverText = {...leavedata, departTransDriverText: driver.Name};
      this.setState({leavedata: driverText});
    } else if (name == 'interimTransDriver') {
      modalscheduledata.interimTransDriver = driver.Id;
      let driverText = {
        ...modalscheduledata,
        interimTransDriverText: driver.Name,
      };
      this.setState({modalscheduledata: driverText});
    } else if (name == 'returnTransDriver') {
      leavedata.returnTransDriver = driver.Id;
      let driverText = {...leavedata, returnTransDriverText: driver.Name};
      this.setState({leavedata: driverText});
    }
  };

  handleComments = (textValue, name, index) => {
    const leavedata = {...this.state.leavedata};
    if (index === 0) {
      leavedata.clientLeaveSchedules[index][name] = textValue;
    } else {
      leavedata[name] = textValue;
    }

    this.setState({leavedata});
  };

  onModalChangeHandleComments = (textValue, name) => {
    const modalscheduledata = {...this.state.modalscheduledata};
    modalscheduledata[name] = textValue;
    this.setState({modalscheduledata});
  };
  //Schedule-Restriction
  getScheduleResctrictions = async (
    scheduletype,
    scheduleTypeText,
    invokedby,
  ) => {
    const leavedata = this.state.leavedata;
    const modalscheduledata = this.state.modalscheduledata;

    let tempflag = true;
    let scheduletypecount = 0;
    leavedata.clientLeaveSchedules.map((item, key) => {
      if (Number(scheduletype) === Number(item.scheduleType)) {
        scheduletypecount++;
      }
      return null;
    });

    var requestdata = {
      ClientId: this.state.ClientId,
      ScheduleType: Number(scheduletype),
      Date: moment(leavedata.scheduledDeparture).format('MM/DD/YYYY'),
    };
    this.toggleLoader(true);
    const response = await apiService.postAsync(
      'GETSCHEDULEPHASERESTRICTIONCRITERIAS',
      requestdata,
    );

    try {
      if (response.status == 200) {
        this.setState({
          scheduleRestrictions: response.data.SchedulePhaseRestictionCriteria,
        });
        this.toggleLoader(false);
        if (invokedby === 'leavewizard' || invokedby === 'schedulemodal') {
          const {scheduleRestrictions} = this.state;
          if (invokedby === 'leavewizard') {
            if (scheduleRestrictions.IsFull === true) {
              alert(
                `You have already requested the maximum weekly number of trips to ${scheduleTypeText} destination.`,
              );
              leavedata.clientLeaveSchedules[0].scheduleType = -1;
              leavedata.clientLeaveSchedules[0].scheduleTypeText = '';
              leavedata.clientLeaveSchedules[0].destination = -1;
              leavedata.clientLeaveSchedules[0].destinationText = '';
              leavedata.clientLeaveSchedules[0].destinationAddress = '';

              this.setState({leavedata: leavedata});
              tempflag = false;
              return false;
            }
            if (scheduleRestrictions.IsMonthlyFull === true) {
              alert(
                `You have already requested the maximum monthly number of trips to ${scheduleTypeText} destination.`,
              );
              leavedata.clientLeaveSchedules[0].scheduleType = -1;
              leavedata.clientLeaveSchedules[0].scheduleTypeText = '';
              leavedata.clientLeaveSchedules[0].destination = -1;
              leavedata.clientLeaveSchedules[0].destinationText = '';
              leavedata.clientLeaveSchedules[0].destinationAddress = '';
              this.setState({
                leavedata: leavedata,
              });
              tempflag = false;
              return false;
            }
            return tempflag;
          } else if (invokedby === 'schedulemodal') {
            if (
              scheduleRestrictions.IsFull === true ||
              scheduleRestrictions.RunningCount + scheduletypecount >
                scheduleRestrictions.WeeklyCount
            ) {
              alert(
                `You have already requested the maximum weekly number of trips to ${scheduleTypeText} destination.`,
              );
              //         this.props.actions.showAlert({ message: `You have already requested the maximum weekly number of trips to ${scheduleTypeText} destination.`, variant: 'error', vertical: "top", horizontal: "right" });
              modalscheduledata.scheduleType = -1;
              modalscheduledata.scheduleTypeText = '';
              modalscheduledata.destination = -1;
              modalscheduledata.destinationText = '';
              modalscheduledata.destinationAddress = '';
              this.setState({modalscheduledata});
              tempflag = false;
              return false;
            }
            if (
              scheduleRestrictions.IsMonthlyFull === true ||
              scheduleRestrictions.MonthlyRunningCount + scheduletypecount >
                scheduleRestrictions.MonthlyCount
            ) {
              alert(
                `You have already requested the maximum monthly number of trips to ${scheduleTypeText} destination.`,
              );
              //   this.props.actions.showAlert({ message: `You have already requested the maximum monthly number of trips to ${scheduleTypeText} destination.`, variant: 'error', vertical: "top", horizontal: "right" });
              modalscheduledata.scheduleType = -1;
              modalscheduledata.scheduleTypeText = '';
              modalscheduledata.destination = -1;
              modalscheduledata.destinationText = '';
              modalscheduledata.destinationAddress = '';
              this.setState({modalscheduledata});
              tempflag = false;
              return false;
            }
            return tempflag;
          }
          return tempflag;
        }
      }
    } catch (error) {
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
      this.setState({scheduleRestrictions: {}});
      tempflag = false;
    }
    return tempflag;
  };

  hideHistoryModal = () => {
    this.setState({
      showHistoryModal: false,
    });
  };

  //index is scheduleindex of leave
  adjustLeaveTimes = (index) => {
    const {leavedata} = {...this.state};
    for (var i = index; i < leavedata.clientLeaveSchedules.length; i++) {
      var priorDeparture =
        i === 0
          ? leavedata.scheduledDeparture
          : leavedata.clientLeaveSchedules[i - 1].endDate;
      var travelTime =
        i === 0
          ? leavedata.departTravelTime
          : leavedata.clientLeaveSchedules[i - 1].interimTravelTime;
      var previousStartDate = new Date(
        leavedata.clientLeaveSchedules[i].startDate,
      );

      leavedata.clientLeaveSchedules[i].startDate = new Date(
        moment(priorDeparture).add(travelTime, 'm'),
      );
      leavedata.clientLeaveSchedules[i].startDate_Date = new Date(
        moment(priorDeparture).add(travelTime, 'm'),
      );
      leavedata.clientLeaveSchedules[i].startDate_Time = new Date(
        moment(priorDeparture).add(travelTime, 'm'),
      );

      // Bug 1341
      var endTime = moment(leavedata.clientLeaveSchedules[i].endDate).diff(
        moment(previousStartDate),
        'minutes',
      );
      leavedata.clientLeaveSchedules[i].endDate = new Date(
        moment(leavedata.clientLeaveSchedules[i].startDate).add(endTime, 'm'),
      );
      leavedata.clientLeaveSchedules[i].endDate_Date = new Date(
        moment(leavedata.clientLeaveSchedules[i].startDate).add(endTime, 'm'),
      );
      leavedata.clientLeaveSchedules[i].endDate_Time = new Date(
        moment(leavedata.clientLeaveSchedules[i].startDate).add(endTime, 'm'),
      );
    }

    if (leavedata.scheduledReturn) {
      let returnTravelTime = leavedata.returnTravelTime;

      let tempschedulereturn = new Date(
        moment(
          new Date(
            leavedata.clientLeaveSchedules[
              leavedata.clientLeaveSchedules.length - 1
            ].endDate,
          ),
        ).add(returnTravelTime, 'm'),
      );

      leavedata.scheduledReturn = tempschedulereturn;
      leavedata.scheduledReturn_Date = tempschedulereturn;
      leavedata.scheduledReturn_Time = tempschedulereturn;
    }
    this.setState({leavedata});
  };

  validateAgenda = async (invokedby, stepId) => {
    let isValidated = true;
    const {leavedata, globalCodes} = this.state;
    const {phaseRestrictions} = this.state;
    console.log('leavedataleavedata iin validateAgenda', leavedata);
    this.toggleLoader(true);
    // for modal we have to manage validation so we keep a copy of current schedule before making changes to state
    let schedules = globalCodes.filter(
      (x) =>
        x.CategoryName === 'ScheduleType' ||
        x.CategoryName === 'DestinationType',
    );
    var requestvalidaetdata = {
      Id: leavedata.Id,
      ClientId: this.state.ClientId,
      LeaveType: leavedata.leave_type,
      ScheduledDeparture: moment
        .utc(leavedata.scheduledDeparture)
        .format('MM/DD/YYYY hh:mm A'),
      ScheduledReturn:
        leavedata.scheduledReturn && stepId === 'stepTen'
          ? moment.utc(leavedata.scheduledReturn).format('MM/DD/YYYY hh:mm A')
          : null,
      ClientLeaveSchedules:
        leavedata.clientLeaveSchedules[0].scheduleType <= 0 ||
        stepId === 'stepOne'
          ? []
          : leavedata.clientLeaveSchedules.map((val, index) => {
              let scheduleType = -1;
              let destination = -1;
              if (
                schedules.some(
                  (x) =>
                    x.Id === Number(val.scheduleType) &&
                    x.CategoryName === 'DestinationType',
                )
              ) {
                scheduleType = val.scheduleType;
                destination = val.scheduleType;
              } else {
                scheduleType = val.scheduleType;
                destination = -1;
              }
              return {
                Id: val.id,
                scheduleType: scheduleType,
                destinationType: destination > 0 ? destination : null,
                startDate: val.startDate
                  ? moment.utc(val.startDate).format('MM/DD/YYYY hh:mm A')
                  : null,
                endDate: val.endDate
                  ? moment.utc(val.endDate).format('MM/DD/YYYY hh:mm A')
                  : null,
              };
            }),
    };

    if (stepId === 'stepFive') {
      requestvalidaetdata.ClientLeaveSchedules =
        requestvalidaetdata.ClientLeaveSchedules.slice(0, 1);
    }

    const response = await apiService.postAsync(
      'VALIDATEAGENDA',
      requestvalidaetdata,
    );
    try {
      if (
        moment(leavedata.scheduledDeparture).diff(new Date(), 'minutes') <
          phaseRestrictions.AdvanceNoticeMinutes &&
        this.props.route.params.action !== 'EditAgenda'
      ) {
        alert(
          `Must give at leas ${phaseRestrictions.AdvanceNoticeMinutes} minutes notice`,
        );
        isValidated = false;
        this.toggleLoader(false);
      } else if (response.data.Success && !response.data.Message) {
        isValidated = true;
        this.toggleLoader(false);
      } else {
        alert(response.data.Message);
        isValidated = false;
        if (invokedby === 'modal') {
          this.setState({showModal: true});
        }
        this.toggleLoader(false);
      }
    } catch (error) {
      this.setState({loading: false});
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
    }
    return isValidated;
  };

  handleNext = async (step) => {
    const {leavedata} = {...this.state};
    if (step == 1) {
      if (Number(leavedata.leave_type) <= 0) {
        alert('Primary purpose is required');
        return false;
      } else if (!leavedata.scheduledDeparture_Date) {
        alert('Please select Date');
        return false;
      } else if (!leavedata.scheduledDeparture_Time) {
        alert('Please select Time');
        return false;
      } else {
        this.toggleLoader(true);
        var requestdata = {
          ClientId: this.state.ClientId,
          LeaveType: Number(leavedata.leave_type),
          Date: moment(leavedata.scheduledDeparture).format('MM/DD/YYYY'),
        };
        const response = await apiService.postAsync(
          'GETLEAVEVALIDATIONCRITERIA',
          requestdata,
        );
        if (response.status == 200) {
          console.log('response in handle next', response, this.state);
          this.setState({
            phaseRestrictions: response.data.LeaveValidationCriteria,
          });
          const {phaseRestrictions, clientLeaveData} = this.state;
          var isPending =
            clientLeaveData?.RequestStatusDescription === 'Pending';
          if (
            moment(leavedata.scheduledDeparture).diff(new Date(), 'minutes') <
              phaseRestrictions.AdvanceNoticeMinutes &&
            !isPending
          ) {
            alert(
              `Must give at least ${phaseRestrictions.AdvanceNoticeMinutes} minutes notice`,
            );
            this.toggleLoader(false);
            return false;
          } else if (phaseRestrictions.IsFull === true) {
            this.toggleLoader(false);
            alert(
              `You have already requested the maximum weekly agendas of type  ` +
                leavedata.leave_typeText,
            );
            return false;
          } else if (phaseRestrictions.IsFullForMonth === true) {
            this.toggleLoader(false);
            alert(
              `You have already requested the maximum Monthly agendas of type  ` +
                leavedata.leave_typeText,
            );
            return false;
          } else {
            if (!leavedata.clientLeaveSchedules[0]['startDate']) {
              leavedata.clientLeaveSchedules[0]['startDate'] =
                leavedata.scheduledDeparture;
              leavedata.clientLeaveSchedules[0]['startDate_Date'] =
                leavedata.scheduledDeparture;
              leavedata.clientLeaveSchedules[0]['startDate_Time'] =
                leavedata.scheduledDeparture;
              this.setState({leavedata});
            }
            if (
              leavedata.clientLeaveSchedules &&
              leavedata.clientLeaveSchedules.length > 0
            ) {
              this.adjustLeaveTimes(0);
            }
            if (!this.touchableInactive) {
              this.touchableInactive = true;

              const isValidated = await this.validateAgenda(
                'mainwizard',
                'stepOne',
              );

              if (!isValidated) {
                return false;
              } else {
                this.touchableInactive = false;
                return {Isvalid: true};
              }
            }
          }
        }
      }
    } else if (step == 2) {
      if (Number(leavedata.clientLeaveSchedules[0].scheduleType) <= 0) {
        alert('Destination type is required');
        return false;
      }
      if (Number(leavedata.clientLeaveSchedules[0].destination) <= 0) {
        alert('Destination is required');
        return false;
      }
      if (!this.touchableInactive) {
        this.touchableInactive = true;
        let isProceed = await this.getScheduleResctrictions(
          leavedata.clientLeaveSchedules[0].scheduleType,
          leavedata.clientLeaveSchedules[0].scheduleTypeText,
          'leavewizard',
        );
        if (!isProceed) {
          return false;
        } else {
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    } else if (step == 3) {
      if (Number(leavedata.departTransMode) <= 0) {
        alert('Transportation mode is required');
        return false;
      } else {
        if (!this.touchableInactive) {
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    } else if (step == 4) {
      const {selectedDateArriving, selectedTimeArriving} = this.state;
      if (!leavedata.clientLeaveSchedules[0].startDate_Date) {
        alert('Please Select Date');
      } else if (!leavedata.clientLeaveSchedules[0].startDate_Time) {
        alert('Please Select Time');
      } else if (
        leavedata.clientLeaveSchedules[0].startDate <=
        leavedata.scheduledDeparture
      ) {
        alert(
          `Date/Time should be greater than ${moment(
            leavedata.scheduledDeparture,
          ).format('MM/DD/YYYY hh:mm A')}`,
        );
      } else {
        if (!this.touchableInactive) {
          this.touchableInactive = true;
          let peviousTravelTime = leavedata.departTravelTime;
          let currentTravelTime = moment(
            leavedata.clientLeaveSchedules[0].startDate,
          ).diff(leavedata.scheduledDeparture, 'minutes');
          const diff = currentTravelTime - peviousTravelTime;
          leavedata.clientLeaveSchedules[0]['endDate'] = new Date(
            moment(leavedata.clientLeaveSchedules[0]['endDate']).add(diff, 'm'),
          );
          leavedata.clientLeaveSchedules[0]['endDate_Date'] =
            leavedata.clientLeaveSchedules[0]['endDate'];
          leavedata.clientLeaveSchedules[0]['endDate_Time'] =
            leavedata.clientLeaveSchedules[0]['endDate'];
          leavedata['departTravelTime'] = moment(
            leavedata.clientLeaveSchedules[0].startDate,
          ).diff(leavedata.scheduledDeparture, 'minutes');
          this.setState({leavedata: leavedata});
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    } else if (step == 5) {
      const {selectedDateLeaving, selectedTimeLeaving, scheduleRestrictions} =
        this.state;
      if (!leavedata.clientLeaveSchedules[0].endDate_Date) {
        alert('Please select date');
      } else if (!leavedata.clientLeaveSchedules[0].endDate_Time) {
        alert('Please select time');
      } else if (
        leavedata.clientLeaveSchedules[0].endDate <=
        leavedata.clientLeaveSchedules[0].startDate
      ) {
        alert(
          `Date/Time should be greater than ${moment(
            leavedata.clientLeaveSchedules[0].startDate,
          ).format('MM/DD/YYYY hh:mm A')}`,
        );
        return false;
      } else if (
        moment(leavedata.clientLeaveSchedules[0].endDate).diff(
          leavedata.clientLeaveSchedules[0].startDate,
          'minutes',
        ) > scheduleRestrictions.ScheduleTimeMaxMinutes
      ) {
        alert(
          `The maximum time at this destination is ${scheduleRestrictions.ScheduleTimeMaxMinutes} minutes`,
        );
        return false;
      } else {
        if (!this.touchableInactive) {
          this.touchableInactive = true;
          const isValidated = await this.validateAgenda(
            'mainwizard',
            'stepFive',
          );
          if (!isValidated) {
            return false;
          } else {
            if (
              this.state.leavedata.clientLeaveSchedules &&
              this.state.leavedata.clientLeaveSchedules.length > 0
            ) {
              this.adjustLeaveTimes(0);
              this.touchableInactive = false;
              return {Isvalid: true};
            }
          }
        }
      }
    } else if (step == 7) {
      if (!this.touchableInactive) {
        this.touchableInactive = true;
        let tempenddate = new Date(
          leavedata.clientLeaveSchedules[
            leavedata.clientLeaveSchedules.length - 1
          ]['endDate'],
        );
        if (!leavedata.scheduledReturn) {
          leavedata.scheduledReturn = tempenddate;
          leavedata.scheduledReturn_Date = tempenddate;
          leavedata.scheduledReturn_Time = tempenddate;
          this.setState({leavedata});
        }
        this.touchableInactive = false;
        return {Isvalid: true};
      }
    } else if (step === 8) {
      if (Number(leavedata.returnTransMode) <= 0) {
        alert('Transportation mode is required');
        return false;
      } else {
        if (!this.touchableInactive) {
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    } else if (step == 9) {
      const {showReturnDate, showReturnTime} = this.state;
      if (!leavedata.scheduledReturn_Date) {
        alert('Please select date');
      } else if (!leavedata.scheduledReturn_Time) {
        alert('Please select time');
      } else if (
        leavedata.scheduledReturn <=
        leavedata.clientLeaveSchedules[
          leavedata.clientLeaveSchedules.length - 1
        ].endDate
      ) {
        alert(
          `Date/Time should be greater than ${moment(
            leavedata.clientLeaveSchedules[
              leavedata.clientLeaveSchedules.length - 1
            ].endDate,
          ).format('MM/DD/YYYY hh:mm A')}`,
        );
        return false;
      } else {
        if (!this.touchableInactive) {
          this.touchableInactive = true;
          leavedata.returnTravelTime = moment(leavedata.scheduledReturn).diff(
            leavedata.clientLeaveSchedules[
              leavedata.clientLeaveSchedules.length - 1
            ].endDate,
            'minutes',
          );
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    }
  };

  // Step-1 -(Belower Modal Stepper)
  onModalChangeSelectedDropdown = async (Category, name) => {
    const modalscheduledata = {...this.state.modalscheduledata};
    let value = Category.Id;
    modalscheduledata[name] = value;
    if (name == 'scheduleType' && value) {
      let scheduleTypeText = Category.FriendlyName;
      modalscheduledata['scheduleTypeText'] = scheduleTypeText;
      this.setState({showDestinationDetail: true});
      let isProceed = await this.getScheduleResctrictions(
        value,
        scheduleTypeText,
        'schedulemodal',
      );
      if (!isProceed) {
        return false;
      } else {
        modalscheduledata.destination = null;
        modalscheduledata.destinationText = '';
        modalscheduledata.destinationAddress = '';
        this.setState({modalscheduledata}, () => {
          this.getDestinationDetails(
            scheduleTypeText,
            value,
            'Horizon',
            Category,
          );
        });
      }
    } else if (name == 'interimTransMode') {
      let intTransModetext = Category.FriendlyName;
      modalscheduledata['interimTransMode'] = value;
      modalscheduledata['interimTransModeText'] = intTransModetext;
      if (Category.FriendlyName !== 'Car') {
        modalscheduledata['interimTransDriver'] = -1;
        modalscheduledata['interimTransDriverText'] = '';
        modalscheduledata['interimTransVehicle'] = -1;
        modalscheduledata['interimTransVehicleText'] = '';
      }

      this.setState({showDepartVehicleDetail: true});
    }
    this.setState({modalscheduledata});
  };

  onHideModalChange = () => {
    this.setState({showDropdownModal: false});
  };

  handleOpenModal = async (e, action, index) => {
    const phaseRestrictions = {...this.state.phaseRestrictions};
    const {leavedata} = JSON.parse(JSON.stringify(this.state));
    // const { leavedata } = { ...this.state }
    if (
      phaseRestrictions.MaximumSchedules &&
      leavedata.clientLeaveSchedules.length >=
        phaseRestrictions.MaximumSchedules &&
      action === 'add'
    ) {
      alert(
        'The maximum number of destinations for this agenda type has been reached',
      );
      return false;
    } else {
      let modalscheduledata = {...this.state.modalscheduledata};
      var scheduleIndex =
        action === 'add' ? leavedata.clientLeaveSchedules.length : index;
      if (scheduleIndex === 0) {
        modalscheduledata.startDate = new Date(leavedata.scheduledDeparture);
        modalscheduledata.startDate_Date = new Date(
          leavedata.scheduledDeparture_Date,
        );
        modalscheduledata.startDate_Time = new Date(
          leavedata.scheduledDeparture_Time,
        );
      } else {
        modalscheduledata.startDate = new Date(
          leavedata.clientLeaveSchedules[scheduleIndex - 1].endDate,
        );
        modalscheduledata.startDate_Date = new Date(
          leavedata.clientLeaveSchedules[scheduleIndex - 1].endDate_Date,
        );
        modalscheduledata.startDate_Time = new Date(
          leavedata.clientLeaveSchedules[scheduleIndex - 1].endDate_Time,
        );
      }
      if (action === 'add') {
        this.setState({showInterimDestinationDetail: false, showModal: true});
      }

      if (action === 'edit') {
        setTimeout(
          () =>
            this.setState({
              showModal: true,
            }),
          1000,
        );
        if (index > 0) {
          modalscheduledata = leavedata.clientLeaveSchedules[scheduleIndex];
          modalscheduledata.interimTransMode =
            leavedata.clientLeaveSchedules[scheduleIndex - 1].interimTransMode;
          modalscheduledata.interimTransModeText =
            leavedata.clientLeaveSchedules[
              scheduleIndex - 1
            ].interimTransModeText;
          modalscheduledata.interimTransDriver =
            leavedata.clientLeaveSchedules[
              scheduleIndex - 1
            ].interimTransDriver;
          modalscheduledata.interimTransDriverText =
            leavedata.clientLeaveSchedules[
              scheduleIndex - 1
            ].interimTransDriverText;
          modalscheduledata.interimTransVehicle =
            leavedata.clientLeaveSchedules[
              scheduleIndex - 1
            ].interimTransVehicle;
          modalscheduledata.interimTransVehicleText =
            leavedata.clientLeaveSchedules[
              scheduleIndex - 1
            ].interimTransVehicleText;
          modalscheduledata.interimTravelTime =
            leavedata.clientLeaveSchedules[scheduleIndex - 1].interimTravelTime;
        } else {
          modalscheduledata = {
            ...leavedata.clientLeaveSchedules[scheduleIndex],
          };
          modalscheduledata.interimTransMode = leavedata.departTransMode;
          modalscheduledata.interimTransModeText =
            leavedata.departTransModeText;
          modalscheduledata.interimTransDriver = leavedata.departTransDriver;
          modalscheduledata.interimTransDriverText =
            leavedata.departTransDriverText;
          modalscheduledata.interimTransVehicle = leavedata.departTransVehicle;
          modalscheduledata.interimTransVehicleText =
            leavedata.departTransVehicleText;
          modalscheduledata.interimTravelTime = leavedata.departTravelTime;
        }
        if (modalscheduledata.interimTransModeText === 'Car') {
          this.setState({showDepartVehicleDetail: true});
        } else {
          this.setState({showDepartVehicleDetail: false});
        }
        this.setState({showInterimDestinationDetail: true});
        this.setState({modalscheduledata}, () => {
          this.getDestinationDetails(
            modalscheduledata.scheduleTypeText,
            modalscheduledata.scheduleType,
            'Horizon',
          );
        });
        this.getScheduleResctrictions(
          modalscheduledata.scheduleType,
          modalscheduledata.scheduleTypeText,
          'modaledit',
        );
      }
      this.setState({
        modalscheduledata,
        scheduleIndex: scheduleIndex,
        modalaction: action,
      });
    }
  };

  handleCloseModal = () => {
    this.setState({
      showModal: false,
      modalscheduledata: {
        id: -1,
        scheduleType: -1,
        scheduleTypeText: '',
        destination: -1,
        destinationText: '',
        startDate: '',
        startDate_Date: '',
        startDate_Time: '',
        endDate: '',
        endDate_Date: '',
        endDate_Time: '',
        comments: '',
        interimTransMode: -1,
        interimTransModeText: '',
        interimTransDriver: -1,
        interimTransDriverText: '',
        interimTransVehicle: -1,
        interimTransVehicleText: '',
        interimTravelTime: 0,
      },
      showInterimDestinationDetail: false,
      showInterimStartDate: false,
      showInterimStartTime: false,
      showInterimEndDate: false,
      showInterimEndTime: false,
    });
  };

  onModalChangeDestination = (destination) => {
    const modalscheduledata = {...this.state.modalscheduledata};
    const destinationDetails = this.state.destinationDetails;
    let destinationindex = destinationDetails.findIndex(
      (data) => data.Value === destination.Value,
    );
    let destinationId = destination.Key;
    let destinationName = destination.Value;
    if (destinationindex > -1) {
      modalscheduledata['destination'] = destinationId;
      modalscheduledata['destinationText'] = destinationName;
      // modalscheduledata["destinationAddress"]=modalscheduledata.destinationAddress
      this.setState({modalscheduledata});
      if (modalscheduledata.destination) {
        this.getDestinationAddress(
          modalscheduledata.destination,
          destinationindex,
          null,
          'Horizon',
          modalscheduledata.scheduleTypeText,
          modalscheduledata.scheduleType,
        );
      }
    } else {
      modalscheduledata['destination'] = null;
      modalscheduledata['destinationText'] = '';
      modalscheduledata['destinationAddress'] = '';
      this.setState({modalscheduledata: modalscheduledata});
    }
  };

  clearDestinationModalNext = () => {
    const {modalscheduledata} = this.state;
    modalscheduledata['destination'] = null;
    modalscheduledata['destinationText'] = '';
    modalscheduledata['destinationAddress'] = '';
    this.setState({modalscheduledata: modalscheduledata});
  };

  handleModalNext = async (step) => {
    const {modalscheduledata, leavedata, scheduleIndex, modalaction} = {
      ...this.state,
    };
    if (step == 1) {
      if (Number(modalscheduledata.scheduleType) <= 0) {
        alert('Destination type is required');
        return false;
      }

      if (Number(modalscheduledata.destination) <= 0) {
        alert('Destination is required');
        return false;
      }
      if (!this.touchableInactive) {
        this.touchableInactive = true;
        let isProceed = await this.getScheduleResctrictions(
          modalscheduledata.scheduleType,
          modalscheduledata.scheduleTypeText,
          'schedulemodal',
        );
        if (!isProceed) {
          return false;
        } else {
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    } else if (step == 2) {
      if (Number(modalscheduledata.interimTransMode) <= 0) {
        alert('Transportation mode is required');
        return false;
      } else {
        if (!this.touchableInactive) {
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    }
    if (step == 3) {
      //
      const {showInterimStartDate, showInterimStartTime, modalaction} =
        this.state;
      if (modalaction === 'add' && !modalscheduledata.startDate_Date) {
        alert('Please select date');
        return false;
      } else if (modalaction === 'add' && !modalscheduledata.startDate_Time) {
        alert('Please select time');
        return false;
      }
      var schedulestart = '';
      if (scheduleIndex === 0) {
        schedulestart = new Date(leavedata.scheduledDeparture);
      } else {
        schedulestart = new Date(
          leavedata.clientLeaveSchedules[scheduleIndex - 1].endDate,
        );
      }
      if (modalscheduledata.startDate <= schedulestart) {
        alert(
          `Date/Time should be greater than ${moment(schedulestart).format(
            'MM/DD/YYYY hh:mm A',
          )}`,
        );
        return false;
      }
      if (!this.touchableInactive) {
        this.touchableInactive = true;
        if (modalaction === 'add') {
          let endDate = '';
          if (modalscheduledata.endDate) {
            endDate = new Date(
              moment(modalscheduledata.startDate).add(
                this.state.schdeulediff,
                'm',
              ),
            );
          } else {
            endDate = modalscheduledata.startDate;
          }
          modalscheduledata.endDate = endDate;
          modalscheduledata.endDate_Date = endDate;
          modalscheduledata.endDate_Time = endDate;
        }
        if (modalscheduledata.endDate && modalaction === 'edit') {
          let oldstartdate = new Date(
            leavedata.clientLeaveSchedules[scheduleIndex].startDate,
          );
          if (oldstartdate < modalscheduledata.startDate) {
            let diffmin = moment(
              leavedata.clientLeaveSchedules[scheduleIndex].endDate,
            ).diff(oldstartdate, 'minutes');
            let endDate = new Date(
              moment(modalscheduledata.startDate).add(diffmin, 'm'),
            );
            modalscheduledata.endDate = endDate;
            modalscheduledata.endDate_Date = endDate;
            modalscheduledata.endDate_Time = endDate;
          }
        }
        modalscheduledata.interimTravelTime = moment(
          modalscheduledata.startDate,
        ).diff(schedulestart, 'minutes');
        this.setState({modalscheduledata});
        this.touchableInactive = false;
        return {Isvalid: true};
      }
    } else if (step === 4) {
      const {showInterimEndDate, showInterimEndTime, modalaction} = this.state;
      const scheduleRestrictions = this.state.scheduleRestrictions;
      if (modalaction === 'add' && !modalscheduledata.endDate_Date) {
        alert('Please select date');
        return false;
      } else if (modalaction === 'add' && !modalscheduledata.endDate_Time) {
        alert('Please select time');
        return false;
      } else if (modalscheduledata.endDate <= modalscheduledata.startDate) {
        alert(
          `Date/Time should be greater than ${moment(
            modalscheduledata.startDate,
          ).format('MM/DD/YYYY hh:mm A')}`,
        );
        return false;
      } else if (
        moment(modalscheduledata.endDate).diff(
          modalscheduledata.startDate,
          'minutes',
        ) >= scheduleRestrictions.ScheduleTimeMaxMinutes
      ) {
        alert(
          `The maximum time at this destination is ${scheduleRestrictions.ScheduleTimeMaxMinutes} minutes`,
        );
        return false;
      } else {
        if (!this.touchableInactive) {
          this.touchableInactive = true;
          this.setState({
            schdeulediff: moment(modalscheduledata.endDate).diff(
              modalscheduledata.startDate,
              'minutes',
            ),
          });
          this.touchableInactive = false;
          return {Isvalid: true};
        }
      }
    }
  };

  handleModalScheduleDateTimeControls = (dateTime, mode, name) => {
    const modalscheduledata = {...this.state.modalscheduledata};
    if (mode == 'date') {
      if (name == 'startDate_Date') {
        this.setState({showInterimStartDate: true, isDatePickerVisible: false});
      } else if (name == 'endDate_Date') {
        this.setState({showInterimEndDate: true, isDatePickerVisible: false});
      }
    } else if (mode == 'time') {
      if (name == 'startDate_Time') {
        this.setState({showInterimStartTime: true, isTimePickerVisible: false});
      } else if (name == 'endDate_Time') {
        this.setState({showInterimEndTime: true, isTimePickerVisible: false});
      }
    }

    var stateName = name.substr(0, name.indexOf('_'));
    modalscheduledata[name] = dateTime;
    this.setState({modalscheduledata});
    var date = new Date(modalscheduledata[stateName + '_Date']);
    var time = new Date(modalscheduledata[stateName + '_Time']);
    if (date && time) {
      date = new Date(date.setHours(time.getHours()));
      date = new Date(date.setMinutes(time.getMinutes()));
      modalscheduledata[stateName] = date;
      this.setState({
        modalscheduledata,
      });
    }
  };

  handleModalFinish = async () => {
    const {modalscheduledata, modalaction, scheduleIndex} = {...this.state};
    let leavedata = {...this.state.leavedata};
    const templeavedata = JSON.parse(JSON.stringify(leavedata));
    let {clientLeaveSchedules} = leavedata;
    if (modalaction === 'add') {
      clientLeaveSchedules.push(modalscheduledata);
    } else {
      clientLeaveSchedules[scheduleIndex].id = modalscheduledata.id;
      clientLeaveSchedules[scheduleIndex].scheduleType =
        modalscheduledata.scheduleType;
      clientLeaveSchedules[scheduleIndex].scheduleTypeText =
        modalscheduledata.scheduleTypeText;
      clientLeaveSchedules[scheduleIndex].destination =
        modalscheduledata.destination;
      clientLeaveSchedules[scheduleIndex].destinationText =
        modalscheduledata.destinationText;
      clientLeaveSchedules[scheduleIndex].destinationAddress =
        modalscheduledata.destinationAddress;
      clientLeaveSchedules[scheduleIndex].startDate =
        modalscheduledata.startDate;
      clientLeaveSchedules[scheduleIndex].startDate_Date =
        modalscheduledata.startDate_Date;
      clientLeaveSchedules[scheduleIndex].startDate_Time =
        modalscheduledata.startDate_Time;
      clientLeaveSchedules[scheduleIndex].endDate = modalscheduledata.endDate;
      clientLeaveSchedules[scheduleIndex].endDate_Date =
        modalscheduledata.endDate_Date;
      clientLeaveSchedules[scheduleIndex].endDate_Time =
        modalscheduledata.endDate_Time;
      clientLeaveSchedules[scheduleIndex].comments = modalscheduledata.comments;
    }
    if (scheduleIndex > 0) {
      clientLeaveSchedules[scheduleIndex - 1].interimTravelTime =
        modalscheduledata.interimTravelTime;
      clientLeaveSchedules[scheduleIndex - 1].interimTransMode =
        modalscheduledata.interimTransMode;
      clientLeaveSchedules[scheduleIndex - 1].interimTransModeText =
        modalscheduledata.interimTransModeText;
      clientLeaveSchedules[scheduleIndex - 1].interimTransDriver =
        modalscheduledata.interimTransDriver;
      clientLeaveSchedules[scheduleIndex - 1].interimTransDriverText =
        modalscheduledata.interimTransDriverText;
      clientLeaveSchedules[scheduleIndex - 1].interimTransVehicle =
        modalscheduledata.interimTransVehicle;
      clientLeaveSchedules[scheduleIndex - 1].interimTransVehicleText =
        modalscheduledata.interimTransVehicleText;

      if (modalaction === 'add') {
        clientLeaveSchedules[scheduleIndex].interimTravelTime = null;
        clientLeaveSchedules[scheduleIndex].interimTransMode = null;
        clientLeaveSchedules[scheduleIndex].interimTransModeText = '';
        clientLeaveSchedules[scheduleIndex].interimTransDriver = null;
        clientLeaveSchedules[scheduleIndex].interimTransDriverText = '';
        clientLeaveSchedules[scheduleIndex].interimTransVehicle = null;
        clientLeaveSchedules[scheduleIndex].interimTransVehicleText = '';
      }
    } else {
      leavedata.departTravelTime = modalscheduledata.interimTravelTime;
      leavedata.departTransMode = modalscheduledata.interimTransMode;
      leavedata.departTransModeText = modalscheduledata.interimTransModeText;
      leavedata.departTransDriver = modalscheduledata.interimTransDriver;
      leavedata.departTransDriverText =
        modalscheduledata.interimTransDriverText;
      leavedata.departTransVehicle = modalscheduledata.interimTransVehicle;
      leavedata.departTransVehicle = modalscheduledata.interimTransVehicleText;
    }

    leavedata.clientLeaveSchedules = clientLeaveSchedules;
    this.setState({
      showModal: false,
      leavedata: leavedata,
    });
    const isValidated = await this.validateAgenda('modal', 'modalfinish');
    if (!isValidated) {
      this.setState({leavedata: templeavedata});
      return false;
    }
    this.setState({
      modalscheduledata: {
        scheduleType: -1,
        scheduleTypeText: '',
        destination: -1,
        destinationText: '',
        startDate: '',
        startDate_Date: '',
        startDate_Time: '',
        endDate: '',
        endDate_Date: '',
        endDate_Time: '',
        comments: '',
        interimTransMode: -1,
        interimTransModeText: '',
        interimTransDriver: -1,
        interimTransDriverText: '',
        interimTransVehicle: -1,
        interimTransVehicleText: '',
        interimTravelTime: 0,
      },
      schedulediff: 0,
      showInterimDestinationDetail: false,
      showInterimStartDate: false,
      showInterimStartTime: false,
      showInterimEndDate: false,
      showInterimEndTime: false,
    });
    this.adjustLeaveTimes(scheduleIndex);
    // }
  };

  handleClientAllowLeavesModal = () => {
    this.setState({showModalAudit: true});
  };

  hideClientAllowLeavesModal = () => {
    this.setState({
      showModalAudit: false,
    });
  };

  handleDeleteschedule = (e, index) => {
    const {clientLeaveSchedules} = {...this.state.leavedata};
    if (index === clientLeaveSchedules.length - 1) {
      clientLeaveSchedules[index - 1].interimTransModeText = '';
      clientLeaveSchedules[index - 1].interimTransMode = '';
      clientLeaveSchedules[index - 1].interimTravelTime = '';
    }
    clientLeaveSchedules.splice(index, 1);
    this.setState({clientLeaveSchedules});
    this.adjustLeaveTimes(index);
  };

  handleReset = () => {
    this.setState({stepJump: 'AddAgnda'});
    var schdeuleDepart = new Date();
    schdeuleDepart.setHours(schdeuleDepart.getHours() + 1);
    schdeuleDepart.setMinutes(0, 0, 0);
    this.setState({
      leavedata: {
        Id: -1,
        leave_type: -1,
        leave_typeText: '',
        scheduledDeparture: schdeuleDepart,
        // Platform.OS === 'ios' ? new Date(clientLeave.ScheduledDeparture) : new Date(moment(clientLeave.ScheduledDeparture).utcOffset(0)),
        scheduledDeparture_Date: schdeuleDepart,
        scheduledDeparture_Time: schdeuleDepart,
        departTravelTime: 0,
        clientLeaveSchedules: [
          {
            id: -1,
            scheduleType: -1,
            scheduleTypeText: '',
            destination: -1,
            destinationText: '',
            startDate: '',
            startDate_Date: '',
            startDate_Time: '',
            endDate: '',
            endDate_Date: '',
            endDate_Time: '',
            comments: '',
          },
        ],
        departTransMode: -1,
        departTransModeText: '',
        departTransDriver: -1,
        departTransDriverText: '',
        departTransVehicle: -1,
        departTransVehicleText: ' ',
        returnTransMode: -1,
        returnTransModeText: '',
        returnTransDriver: -1,
        returnTransDriverText: '',
        returnTransVehicle: -1,
        returnTransVehicleText: ' ',
        scheduledReturn: '',
        scheduledReturn_Date: '',
        scheduledReturn_Time: '',
        returnTravelTime: '',
        comments: '',
      },
      schedulediff: 0,
      showDepartureDate: false,
      showDepartureTime: false,
      showDestinationDetail: false,
      showDepartVehicleDetail: false,
      selectedDateArriving: false,
      selectedTimeArriving: false,
      selectedDateLeaving: false,
      selectedTimeLeaving: false,
      returnVehicleDetail: false,
      showReturnDate: false,
      showReturnTime: false,
    });
  };

  handleFinish = async () => {
    const isValidated = await this.validateAgenda('mainwizard', 'stepTen');
    if (!isValidated) {
      return false;
    } else {
      const {leavedata, globalCodes} = {...this.state};
      let finalleavedata = JSON.parse(JSON.stringify(this.state.leavedata));

      let schedules = globalCodes.filter(
        (x) =>
          x.CategoryName === 'ScheduleType' ||
          x.CategoryName === 'DestinationType',
      );
      let kioskLeaveRequestStatus = globalCodes.filter(
        (x) =>
          x.CategoryName === 'KioskLeaveRequestStatus' &&
          x.RecordDeleted === 'N',
      );
      finalleavedata.clientLeaveSchedules.map((item, key) => {
        if (
          schedules.some(
            (x) =>
              x.Id === Number(item.scheduleType) &&
              x.CategoryName === 'DestinationType',
          )
        ) {
          item.destinationType = item.scheduleType;
          item.scheduleType = schedules.filter(
            (y) => y.CategoryName === 'ScheduleType' && y.CodeName === 'Other',
          )[0].Id;
        }

        item.scheduleDestinationKey = item.destination;
        item.recordDeleted = 'N';
        item.startDate = moment
          .utc(item.startDate)
          .format('YYYY/MM/DD hh:mm A');
        item.endDate = moment.utc(item.endDate).format('YYYY/MM/DD hh:mm A');
        item.returnsToCenter =
          key === leavedata.clientLeaveSchedules.length - 1 ? 'Y' : 'N';
        return null;
      });
      finalleavedata.departTransDriver =
        Number(finalleavedata.departTransDriver) > 0
          ? finalleavedata.departTransDriver
          : null;
      finalleavedata.departTransVehicle =
        Number(finalleavedata.departTransVehicle) > 0
          ? finalleavedata.departTransVehicle
          : null;
      finalleavedata.scheduledDeparture = moment
        .utc(finalleavedata.scheduledDeparture)
        .format('YYYY/MM/DD hh:mm A');
      finalleavedata.scheduledReturn = moment
        .utc(finalleavedata.scheduledReturn)
        .format('YYYY/MM/DD hh:mm A');
      finalleavedata.returnTransDriver =
        Number(finalleavedata.returnTransDriver) > 0
          ? finalleavedata.returnTransDriver
          : null;
      finalleavedata.returnTransVehicle =
        Number(finalleavedata.returnTransVehicle) > 0
          ? finalleavedata.returnTransVehicle
          : null;
      finalleavedata.requestStatus = Number(
        kioskLeaveRequestStatus.filter((x) => x.CodeName === 'Requested')[0].Id,
      );
      finalleavedata.clientId = this.state.ClientId;
      finalleavedata.recordDeleted = 'N';

      console.log('finalleavedata', finalleavedata);
      let data = {Json: JSON.stringify(finalleavedata)};
      if (this.state.IsStaffLogin) {
        data.ModifiedBy = this.state.StaffUserName;
      }
      apiService.post('POSTINSERTMODIFYAGENDA', data).then(
        (response) => {
          if (response.status == 200) {
            showMessage({
              message: response.data.Message,
              type: 'info',
            });
            this.props.navigation.navigate('Agendas');
            this.toggleLoader(false);
          }
        },
        (error) => {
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

  stepView1 = () => {
    const {
      leavedata,
      showDropdownModal,
      agendaPurpose,
      showDepartureDate,
      showDepartureTime,
      isDatePickerVisible,
      isTimePickerVisible,
    } = this.state;
    console.log('leavedataleavedata', leavedata);
    var scheduledDeparture_Time = leavedata.scheduledDeparture_Time;
    return (
      <View style={styles.innerStepMainView}>
        <Text style={styles.textStepQues}>
          What is the primary purpose of your agenda request ?
        </Text>
        <TouchableOpacity
          style={styles.touchableDropdownField}
          onPress={() => this.agendaPurpose()}>
          {leavedata.leave_typeText == '' ? (
            <Text style={styles.textDropdownField}>Select an Option</Text>
          ) : (
            <Text style={styles.textDropdownField}>
              {this.state.globalCodes
                .filter(
                  (x) =>
                    x.CategoryName === 'LeaveType' &&
                    x.RecordDeleted === 'N' &&
                    x.CodeName !== 'Meeting' &&
                    x.CodeName !== 'Treatment',
                )
                .filter((x) => x.Id === leavedata.leave_type)
                .map((item) => {
                  return (
                    <Text style={agendaStyles.text1}>{item.FriendlyName}</Text>
                  );
                })}
            </Text>
          )}
          <Image source={Images.dropdownIcon} style={styles.fieldArrowIcon} />
        </TouchableOpacity>
        {console.log('agendaPurpose?.length', agendaPurpose?.length)}
        {agendaPurpose?.length !== 0 ? (
          <DropDownModal
            showDropdownModal={showDropdownModal}
            selectedDropdownValue={(value) => this.selectedDropdownValue(value)}
            agendaData={agendaPurpose}
            onClose={() => this.hideAddAgendaModal()}
          />
        ) : null}

        <View style={styles.viewDateTimeMain}>
          <Text style={[styles.textStepQues, {marginTop: '3%'}]}>
            What date are you leaving this center?
          </Text>
          <TouchableOpacity
            style={styles.touchableDateTimeField}
            onPress={() => this.setDateTime('date')}>
            {!leavedata.scheduledDeparture_Date ? (
              <Text style={styles.textDateTimeField}>Select Date </Text>
            ) : (
              <Text style={styles.textDateTimeField}>
                <FormatDateTime
                  date={leavedata.scheduledDeparture_Date}
                  format={'MM/DD/YYYY'}
                />
              </Text>
            )}
            <CalenderPicker
              isDateVisible={isDatePickerVisible}
              mode={'date'}
              date={leavedata.scheduledDeparture_Date}
              // minimumDate={moment(new Date())
              //   .add(1, 'h')
              //   .toDate()
              //   .setMinutes(0, 0, 0)}
              // maximumDate={moment(new Date())
              //   .add(30, 'd')
              //   .toDate()
              //   .setHours(23, 59, 59, 999)}
              handleDateConfirm={(date) =>
                this.handleDateConfirm(date, 'date', 'scheduledDeparture_Date')
              }
              onCancel={this.onCancel}
            />
          </TouchableOpacity>

          <Text style={[styles.textStepQues, {marginTop: '3%'}]}>
            What time are you leaving this center?
          </Text>
          <TouchableOpacity
            style={styles.touchableDateTimeField}
            onPress={() => this.setDateTime('time')}>
            {!leavedata.scheduledDeparture_Time ? (
              <Text style={styles.textDateTimeField}>Select Time</Text>
            ) : (
              <Text style={agendaStyles.text2}>
                {Platform.OS === 'ios'
                  ? moment(scheduledDeparture_Time).format('hh:mm a')
                  : moment(scheduledDeparture_Time).format('hh:mm a')}
              </Text>
            )}
            <TimePicker
              isTimeVisible={isTimePickerVisible}
              mode={'time'}
              CurrentTimeValue={leavedata.scheduledDeparture_Time}
              handleTimeConfirm={(time) =>
                this.handleDateConfirm(time, 'time', 'scheduledDeparture_Time')
              }
              onCancel={this.onCancel}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  render() {
    const {
      isDatePickerVisible,
      isTimePickerVisible,
      showDropdownModal,
      showDestinationDetail,
      showInterimDestinationDetail,
      showDestinationModal,
      showModalAudit,
      destinationData,
      destinationType,
      destinationDetails,
      transportationMode,
      leavedata,
      showVehicleModal,
      showDriverModal,
      showDepartVehicleDetail,
      vehicleData,
      driverData,
      modalscheduledata,
      auth,
      returnVehicleDetail,
      isLoading,
      clientLeaveData,
    } = this.state;
    const Un = (props) => (
      <Text style={{textDecorationLine: 'underline'}}>{props.children}</Text>
    );

    return (
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.viewHeader}>
          <Header
            drawerIcon={true}
            messageIcon={true}
            bellIcon={true}
            navigation={this.props.navigation}
          />
        </View>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{flexGrow: 1}}>
          <View style={styles.container2}>
            <View style={styles.innerContainer2}>
              <View style={styles.viewMainStepper}>
                {clientLeaveData?.RequestStatusDescription === 'Pending' && (
                  <View style={{marginHorizontal: '3%', marginVertical: '4%'}}>
                    <Text style={{color: 'black'}}>
                      {clientLeaveData?.DenialReason}
                    </Text>
                  </View>
                )}
                <StepperContainer submitButtonText={'Finish'}>
                  {this.state.stepJump === 'AddAgnda' && (
                    <StepView
                      title="Step 1"
                      onNext={() => this.handleNext(1)}
                      onJumpOver={this.state.stepJump}
                      startOverButtonText="Back">
                      {this.stepView1()}
                    </StepView>
                  )}
                  {this.state.stepJump === 'EditAgenda' && (
                    <StepView
                      title="Step 1"
                      onNext={() => this.handleNext(1)}
                      onJumpOver={this.state.stepJump}
                      startOverButtonText="Back">
                      {this.stepView1()}
                    </StepView>
                  )}
                  {this.state.stepJump === 'CopyAgenda' && (
                    <StepView
                      title="Step 1"
                      onNext={() => this.handleNext(1)}
                      onJumpOver={this.state.stepJump}
                      startOverButtonText="Back">
                      {this.stepView1()}
                    </StepView>
                  )}

                  {/*---------------------------------------------Step 2---------------------------------------------------*/}
                  <StepView
                    title="Step 2"
                    onNext={() => this.handleNext(2)}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={styles.innerStepMainView}>
                      {/* ----Destination-Type Dropdown */}
                      <Text style={styles.textStepQues}>
                        Where are you going?
                      </Text>
                      <TouchableOpacity
                        style={styles.touchableDropdownField}
                        onPress={() => this.destinationType()}>
                        {leavedata.clientLeaveSchedules[0].scheduleTypeText ==
                        '' ? (
                          <Text style={styles.textDropdownField}>
                            Select an Option
                          </Text>
                        ) : (
                          <Text style={styles.textDropdownField}>
                            {this.state.globalCodes
                              .filter(
                                (x) =>
                                  (x.CategoryName === 'ScheduleType' ||
                                    x.CategoryName === 'DestinationType') &&
                                  !(
                                    x.CategoryName === 'ScheduleType' &&
                                    x.CodeName === 'Other'
                                  ) &&
                                  x.CodeName !== 'Meeting' &&
                                  x.CodeName !== 'Treatment',
                              )
                              .filter(
                                (x) =>
                                  x.Id ===
                                  leavedata.clientLeaveSchedules[0]
                                    .scheduleType,
                              )
                              .map((item) => {
                                return (
                                  <Text style={agendaStyles.friendlyNameText}>
                                    {item.FriendlyName}
                                  </Text>
                                );
                              })}
                          </Text>
                        )}
                        <Image
                          source={Images.dropdownIcon}
                          style={styles.fieldArrowIcon}
                        />
                      </TouchableOpacity>
                      {destinationType?.length !== 0 ? (
                        <DropDownModal
                          showDropdownModal={showDropdownModal}
                          selectedDropdownValue={(value) =>
                            this.selectedDropdownValue(
                              value,
                              'DestinationType',
                              0,
                            )
                          }
                          agendaData={destinationType}
                          onClose={() => this.hideAddAgendaModal()}
                        />
                      ) : null}

                      {/* ----Destination Dropdown */}
                      {destinationDetails !== null ? (
                        <View>
                          {destinationDetails?.length !== 0 &&
                          showDestinationDetail ? (
                            <View style={styles.innerStepMainView}>
                              <Text
                                style={[
                                  styles.textStepQues,
                                  {marginVertical: '3%'},
                                ]}>
                                Destination
                              </Text>
                              <TouchableOpacity
                                style={[
                                  styles.touchableDropdownField,
                                  {backgroundColor: '#E8E8E8'},
                                ]}
                                onPress={() => this.Destination()}>
                                <View style={{width: '80%'}}>
                                  {leavedata.clientLeaveSchedules[0]
                                    .destinationText == '' ? (
                                    <Text style={styles.textDropdownField}>
                                      Select an Option
                                    </Text>
                                  ) : (
                                    <Text style={styles.textDropdownField}>
                                      {
                                        leavedata.clientLeaveSchedules[0]
                                          .destinationText
                                      }
                                    </Text>
                                  )}
                                </View>
                                <View style={styles.viewCrossIconDestiny}>
                                  <TouchableOpacity
                                    onPress={() => this.clearDestination(0)}>
                                    {destinationDetails?.length !== 1 &&
                                    leavedata.clientLeaveSchedules[0]
                                      .destinationText !== '' ? (
                                      <Image
                                        source={Images.cross_icon}
                                        style={styles.crossIcon}
                                      />
                                    ) : null}
                                  </TouchableOpacity>
                                  <Image
                                    source={Images.dropdownIcon}
                                    style={styles.fieldArrowIcon}
                                  />
                                </View>
                              </TouchableOpacity>
                              <View style={{marginTop: 10}}>
                                <Text>
                                  {
                                    leavedata.clientLeaveSchedules[0]
                                      .destinationAddress
                                  }
                                </Text>
                              </View>

                              {destinationDetails !== null ? (
                                <View>
                                  {destinationData?.length !== 0 ? (
                                    <VehicleModal
                                      showDropdownModal={showDestinationModal}
                                      selectedDropdownValue={(value) =>
                                        this.selectDestination(value, 0)
                                      }
                                      vehicleData={destinationData}
                                      onClose={() => this.hideAddAgendaModal()}
                                    />
                                  ) : null}
                                </View>
                              ) : null}
                            </View>
                          ) : null}
                        </View>
                      ) : (
                        <View>
                          <Text
                            style={[
                              styles.textStepQues,
                              {marginVertical: '3%'},
                            ]}>
                            Destination
                          </Text>
                          <TouchableOpacity style={agendaStyles.noOptionsView}>
                            <View style={{width: '100%'}}>
                              <Text
                                style={[
                                  styles.textDropdownField,
                                  {color: '#7b8185'},
                                ]}>
                                No Options
                              </Text>
                            </View>
                          </TouchableOpacity>
                        </View>
                      )}
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 3---------------------------------------------------*/}
                  <StepView
                    title="Step 3"
                    onNext={() => this.handleNext(3)}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <Text style={{fontWeight: 'bold'}}>
                        How will you get to{' '}
                        {leavedata.clientLeaveSchedules[0].destinationText}?
                      </Text>
                      <TouchableOpacity
                        style={agendaStyles.selectOption}
                        onPress={() => this.transportationMode()}>
                        {leavedata.departTransModeText == '' ? (
                          <Text style={agendaStyles.text1}>
                            Select an Option
                          </Text>
                        ) : (
                          <Text style={agendaStyles.text1}>
                            {this.state.globalCodes
                              .filter(
                                (x) => x.CategoryName === 'TransportationMode',
                              )
                              .filter((x) => x.Id === leavedata.departTransMode)
                              .map((item) => {
                                return (
                                  <Text style={agendaStyles.friendlyNameText}>
                                    {item.FriendlyName}
                                  </Text>
                                );
                              })}
                          </Text>
                        )}
                        <Image
                          source={Images.dropdownIcon}
                          style={agendaStyles.dropDownImage}
                        />
                      </TouchableOpacity>
                      {transportationMode?.length !== 0 ? (
                        <DropDownModal
                          showDropdownModal={showDropdownModal}
                          selectedDropdownValue={(value) =>
                            this.selectedDropdownValue(value, 'departTransMode')
                          }
                          agendaData={transportationMode}
                          onClose={() => this.hideAddAgendaModal()}
                        />
                      ) : null}
                      {leavedata.departTransModeText == 'Car' &&
                      showDepartVehicleDetail === true ? (
                        <View style={{height: 'auto'}}>
                          <Text style={agendaStyles.modalDriverTetxt}>
                            Vehicle
                          </Text>
                          <TouchableOpacity
                            style={agendaStyles.driverVehicle}
                            onPress={() => this.transportationVehicle()}>
                            {!leavedata.departTransVehicleText.trim() ? (
                              <Text style={agendaStyles.text1}>
                                Select an Option
                              </Text>
                            ) : (
                              <Text style={agendaStyles.text1}>
                                {leavedata.departTransVehicleText}
                              </Text>
                            )}
                            <Image
                              source={Images.dropdownIcon}
                              style={agendaStyles.dropDownImage}
                            />
                          </TouchableOpacity>
                          {vehicleData?.length !== 0 ? (
                            <VehicleModal
                              showDropdownModal={showVehicleModal}
                              selectedDropdownValue={(value) =>
                                this.selectVehicle(value, 'departTransVehicle')
                              }
                              vehicleData={vehicleData}
                              onClose={() => this.hideAddAgendaModal()}
                            />
                          ) : null}
                          <Text style={agendaStyles.modalDriverTetxt}>
                            Driver
                          </Text>
                          <TouchableOpacity
                            style={agendaStyles.driverVehicle}
                            onPress={() => this.transportationDriver()}>
                            {!leavedata.departTransDriverText ? (
                              <Text style={agendaStyles.text1}>
                                Select an Option
                              </Text>
                            ) : (
                              <Text style={agendaStyles.text1}>
                                {leavedata.departTransDriverText}
                              </Text>
                            )}
                            <Image
                              source={Images.dropdownIcon}
                              style={agendaStyles.dropDownImage}
                            />
                          </TouchableOpacity>
                          {driverData?.length !== 0 ? (
                            <VehicleModal
                              showDropdownModal={showDriverModal}
                              selectedDropdownValue={(value) =>
                                this.selectDriver(value, 'departTransDriver')
                              }
                              vehicleData={driverData}
                              onClose={() => this.hideAddAgendaModal()}
                            />
                          ) : null}
                          <View style={{width: '97%'}}>
                            <Text style={{fontWeight: '700', marginTop: '3%'}}>
                              Note: If you do not have valid vehicle and/or
                              driver information on file, your driver will be
                              required to provide their license, registration
                              and insurance information before you can sign out.
                            </Text>
                          </View>
                        </View>
                      ) : null}
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 4---------------------------------------------------*/}
                  <StepView
                    title="Step 4"
                    onNext={() => this.handleNext(4)}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <Text style={{fontWeight: 'bold'}}>
                        What time will you arrive at{' '}
                        {leavedata.clientLeaveSchedules[0].destinationText}?
                      </Text>
                      <TouchableOpacity
                        style={agendaStyles.selectDateView}
                        onPress={() => this.setDateTime('date')}>
                        {!leavedata.clientLeaveSchedules[0].startDate_Date ? (
                          <Text style={agendaStyles.text2}>Select Date </Text>
                        ) : (
                          <Text style={agendaStyles.text2}>
                            {moment(
                              leavedata.clientLeaveSchedules[0].startDate_Date,
                            ).format('MM/DD/YYYY')}{' '}
                          </Text>
                        )}
                        {isDatePickerVisible && (
                          <CalenderPicker
                            isDateVisible={isDatePickerVisible}
                            mode={'date'}
                            date={
                              leavedata.clientLeaveSchedules[0].startDate_Date
                            }
                            minimumDate={leavedata.scheduledDeparture}
                            maximumDate={moment(leavedata.scheduledDeparture)
                              .add(30, 'd')
                              .toDate()
                              .setHours(23, 59, 59, 999)}
                            handleDateConfirm={(date) =>
                              this.handleScheduleDateTimeControls(
                                date,
                                'date',
                                'startDate_Date',
                                '0',
                              )
                            }
                            onCancel={this.onCancel}
                          />
                        )}
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={agendaStyles.selectTimeView}
                        onPress={() => this.setDateTime('time')}>
                        {!leavedata.clientLeaveSchedules[0].startDate_Time ? (
                          <Text style={agendaStyles.text2}>Select Time</Text>
                        ) : (
                          <Text style={agendaStyles.text2}>
                            {' '}
                            {moment(
                              leavedata.clientLeaveSchedules[0].startDate_Time,
                            ).format('hh:mm A')}
                          </Text>
                        )}
                        {isTimePickerVisible && (
                          <TimePicker
                            isTimeVisible={isTimePickerVisible}
                            mode={'time'}
                            CurrentTimeValue={
                              leavedata.clientLeaveSchedules[0].startDate_Time
                            }
                            handleTimeConfirm={(time) =>
                              this.handleScheduleDateTimeControls(
                                time,
                                'time',
                                'startDate_Time',
                                0,
                              )
                            }
                            onCancel={this.onCancel}
                          />
                        )}
                      </TouchableOpacity>
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 5---------------------------------------------------*/}
                  <StepView
                    title="Step 5"
                    onNext={() => this.handleNext(5)}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <Text style={{fontWeight: 'bold'}}>
                        What time will you be leaving{' '}
                        {leavedata.clientLeaveSchedules[0].destinationText} ?
                      </Text>
                      <TouchableOpacity
                        style={agendaStyles.selectDate2}
                        onPress={() => this.setDateTime('date')}>
                        {!leavedata.clientLeaveSchedules[0].endDate_Date ? (
                          <Text style={agendaStyles.text2}>Select Date </Text>
                        ) : (
                          <Text style={agendaStyles.text2}>
                            {moment(
                              leavedata.clientLeaveSchedules[0].endDate_Date,
                            ).format('MM/DD/YYYY')}
                          </Text>
                        )}

                        {isDatePickerVisible && (
                          <CalenderPicker
                            isDateVisible={isDatePickerVisible}
                            mode={'date'}
                            date={
                              leavedata.clientLeaveSchedules[0].endDate_Date
                            }
                            minimumDate={
                              leavedata.clientLeaveSchedules[0].startDate
                            }
                            maximumDate={moment(
                              leavedata.clientLeaveSchedules[0].startDate,
                            )
                              .add(30, 'd')
                              .toDate()
                              .setHours(23, 59, 59, 999)}
                            handleDateConfirm={(date) =>
                              this.handleScheduleDateTimeControls(
                                date,
                                'date',
                                'endDate_Date',
                                '0',
                              )
                            }
                            onCancel={this.onCancel}
                          />
                        )}
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={agendaStyles.selectTime2}
                        onPress={() => this.setDateTime('time')}>
                        {!leavedata.clientLeaveSchedules[0].endDate_Time ? (
                          <Text style={agendaStyles.text2}>Select Time</Text>
                        ) : (
                          <Text style={agendaStyles.text2}>
                            {moment(
                              leavedata.clientLeaveSchedules[0].endDate_Time,
                            ).format('hh:mm A')}
                          </Text>
                        )}
                        {isTimePickerVisible && (
                          <TimePicker
                            isTimeVisible={isTimePickerVisible}
                            mode={'time'}
                            CurrentTimeValue={
                              leavedata.clientLeaveSchedules[0].endDate_Time
                            }
                            handleTimeConfirm={(time) =>
                              this.handleScheduleDateTimeControls(
                                time,
                                'time',
                                'endDate_Time',
                                '0',
                              )
                            }
                            onCancel={this.onCancel}
                          />
                        )}
                      </TouchableOpacity>
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 6--------------------------------------------------*/}
                  <StepView
                    title="Step 6"
                    onNext={() => ({Isvalid: true})}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <Text style={{fontWeight: 'bold'}}>Comments</Text>
                      <View style={agendaStyles.commentsView}>
                        <TextInput
                          placeholder="Add Comments"
                          placeholderTextColor="grey"
                          textAlignVertical={'top'}
                          value={
                            this.state.leavedata.clientLeaveSchedules[0]
                              .comments
                          }
                          onChangeText={(text) =>
                            this.handleComments(text, 'comments', 0)
                          }
                          style={agendaStyles.commentText}
                          multiline={true}
                          numberOfLines={5}
                        />
                      </View>
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 7---------------------------------------------------*/}
                  <StepView
                    title="Step 7"
                    onPrevious={(e) => this.handleOpenModal(e, 'add', null)}
                    previousButtonText="Add destination"
                    onStartOver={() => this.handleReset()}
                    onNext={() => this.handleNext(7)}>
                    <View style={agendaStyles.departingView}>
                      <Text style={agendaStyles.departingText}>
                        Departing the center at:{' '}
                        {moment(leavedata.scheduledDeparture).format(
                          'MM/DD hh:mm A',
                        )}
                      </Text>
                      <Text style={agendaStyles.travelByText}>
                        Travel by {leavedata.departTransModeText} :{' '}
                        <Un>{leavedata.departTravelTime} minutes</Un>
                      </Text>
                      {leavedata.clientLeaveSchedules.map(
                        (schedule, key, item) => {
                          const travelBy =
                            schedule.interimTransMode &&
                            schedule.interimTravelTime &&
                            key < leavedata.clientLeaveSchedules?.length - 1 ? (
                              <Text style={agendaStyles.travleByMinutes}>
                                Travel by {schedule.interimTransModeText} :{' '}
                                <Un>{schedule.interimTravelTime} minutes</Un>
                              </Text>
                            ) : null;
                          return (
                            <View key={key}>
                              <View style={agendaStyles.fromTime} key={key}>
                                <View style={{width: '80%'}}>
                                  <Text style={agendaStyles.fromTimeText}>
                                    At <Un>{schedule.destinationText} </Un> from{' '}
                                    <Un>
                                      {moment(schedule.startDate).format(
                                        'MM/DD hh:mm A',
                                      )}
                                    </Un>{' '}
                                    to{' '}
                                    <Un>
                                      {moment(schedule.endDate).format(
                                        'MM/DD hh:mm A',
                                      )}
                                    </Un>
                                  </Text>
                                </View>
                                {key >= 1 && (
                                  <TouchableOpacity
                                    onPress={() =>
                                      this.handleDeleteschedule(item, key)
                                    }>
                                    <Image
                                      source={Images.delete_icon}
                                      style={agendaStyles.deleteEdit}
                                    />
                                  </TouchableOpacity>
                                )}
                                <TouchableOpacity
                                  onPress={() =>
                                    this.handleOpenModal(item, 'edit', key)
                                  }>
                                  <Image
                                    source={Images.edit}
                                    style={agendaStyles.deleteEdit}
                                  />
                                </TouchableOpacity>
                              </View>
                              {travelBy}
                            </View>
                          );
                        },
                      )}
                      {/* </View> */}
                      <Text style={agendaStyles.returningText}>
                        Will you be returning to the center (or to home) from{' '}
                        {
                          leavedata.clientLeaveSchedules[
                            leavedata.clientLeaveSchedules?.length - 1
                          ].destinationText
                        }
                        ?
                      </Text>
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 8---------------------------------------------------*/}
                  <StepView
                    title="Step 8"
                    onNext={() => this.handleNext(8)}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <Text style={{fontWeight: 'bold'}}>
                        How will you get back to the center?
                      </Text>
                      <TouchableOpacity
                        style={agendaStyles.selectOption}
                        onPress={() => this.transportationMode()}>
                        {leavedata.returnTransModeText == '' ? (
                          <Text style={agendaStyles.text1}>
                            Select an Option
                          </Text>
                        ) : (
                          <Text style={agendaStyles.text1}>
                            {this.state.globalCodes
                              .filter(
                                (x) => x.CategoryName === 'TransportationMode',
                              )
                              .filter((x) => x.Id === leavedata.returnTransMode)
                              .map((item) => {
                                return (
                                  <Text style={agendaStyles.friendlyNameText}>
                                    {item.FriendlyName}
                                  </Text>
                                );
                              })}
                          </Text>
                        )}
                        <Image
                          source={Images.dropdownIcon}
                          style={agendaStyles.dropDownImage}
                        />
                      </TouchableOpacity>
                      {transportationMode?.length !== 0 ? (
                        <DropDownModal
                          showDropdownModal={showDropdownModal}
                          selectedDropdownValue={(value) =>
                            this.selectedDropdownValue(value, 'returnTransMode')
                          }
                          agendaData={transportationMode}
                          onClose={() => this.hideAddAgendaModal()}
                        />
                      ) : null}
                      {leavedata.returnTransModeText == 'Car' &&
                      returnVehicleDetail === true ? (
                        <View style={{height: 'auto'}}>
                          <Text style={agendaStyles.modalDriverTetxt}>
                            Vehicle
                          </Text>
                          <TouchableOpacity
                            style={agendaStyles.driverVehicle}
                            onPress={() => this.transportationVehicle()}>
                            {!leavedata.returnTransVehicleText?.trim() ? (
                              <Text style={agendaStyles.text1}>
                                Select an Option
                              </Text>
                            ) : (
                              <Text style={agendaStyles.text1}>
                                {leavedata.returnTransVehicleText}
                              </Text>
                            )}
                            <Image
                              source={Images.dropdownIcon}
                              style={agendaStyles.dropDownImage}
                            />
                          </TouchableOpacity>
                          {vehicleData?.length !== 0 ? (
                            <VehicleModal
                              showDropdownModal={showVehicleModal}
                              selectedDropdownValue={(value) =>
                                this.selectVehicle(value, 'returnTransVehicle')
                              }
                              vehicleData={vehicleData}
                              onClose={() => this.hideAddAgendaModal()}
                            />
                          ) : null}
                          <Text style={agendaStyles.modalDriverTetxt}>
                            Driver
                          </Text>
                          <TouchableOpacity
                            style={agendaStyles.driverVehicle}
                            onPress={() => this.transportationDriver()}>
                            {!leavedata.returnTransDriverText ? (
                              <Text style={agendaStyles.text1}>
                                Select an Option
                              </Text>
                            ) : (
                              <Text style={agendaStyles.text1}>
                                {leavedata.returnTransDriverText}
                              </Text>
                            )}
                            <Image
                              source={Images.dropdownIcon}
                              style={agendaStyles.dropDownImage}
                            />
                          </TouchableOpacity>
                          {driverData?.length !== 0 ? (
                            <VehicleModal
                              showDropdownModal={showDriverModal}
                              selectedDropdownValue={(value) =>
                                this.selectDriver(value, 'returnTransDriver')
                              }
                              vehicleData={driverData}
                              onClose={() => this.hideAddAgendaModal()}
                            />
                          ) : null}
                          <View style={{width: '97%'}}>
                            <Text
                              style={{fontWeight: '700', marginTop: '2.5%'}}>
                              Note: If you do not have valid vehicle and/or
                              driver information on file, your driver will be
                              required to provide their license, registration
                              and insurance information before you can sign out.
                            </Text>
                          </View>
                        </View>
                      ) : null}
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 9---------------------------------------------------*/}
                  <StepView
                    title="Step 9"
                    onNext={() => this.handleNext(9)}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <Text style={{fontWeight: 'bold'}}>
                        What time will you arrive back at the center?
                      </Text>
                      <TouchableOpacity
                        style={agendaStyles.selectDate3}
                        onPress={() => this.setDateTime('date')}>
                        {!leavedata.scheduledReturn_Date ? (
                          <Text style={agendaStyles.text2}>Select Date </Text>
                        ) : (
                          <Text style={agendaStyles.text2}>
                            {moment(leavedata.scheduledReturn_Date).format(
                              'MM/DD/YYYY',
                            )}
                          </Text>
                        )}
                        {isDatePickerVisible && (
                          <CalenderPicker
                            isDateVisible={isDatePickerVisible}
                            mode={'date'}
                            date={leavedata.scheduledReturn_Date}
                            minimumDate={
                              leavedata.clientLeaveSchedules[
                                leavedata.clientLeaveSchedules.length - 1
                              ].endDate
                            }
                            maximumDate={moment(
                              leavedata.clientLeaveSchedules[
                                leavedata.clientLeaveSchedules.length - 1
                              ].endDate,
                            )
                              .add(30, 'd')
                              .toDate()
                              .setHours(23, 59, 59, 999)}
                            handleDateConfirm={(date) =>
                              this.handleDateConfirm(
                                date,
                                'date',
                                'scheduledReturn_Date',
                              )
                            }
                            onCancel={this.onCancel}
                          />
                        )}
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={agendaStyles.selectTime3}
                        onPress={() => this.setDateTime('time')}>
                        {!leavedata.scheduledReturn_Time ? (
                          <Text style={agendaStyles.text2}>Select Time</Text>
                        ) : (
                          <Text style={agendaStyles.text2}>
                            {' '}
                            {moment(leavedata.scheduledReturn_Time).format(
                              'hh:mm A',
                            )}
                          </Text>
                        )}
                        {isTimePickerVisible && (
                          <TimePicker
                            isTimeVisible={isTimePickerVisible}
                            mode={'time'}
                            CurrentTimeValue={leavedata.scheduledReturn_Time}
                            handleTimeConfirm={(time) =>
                              this.handleDateConfirm(
                                time,
                                'time',
                                'scheduledReturn_Time',
                              )
                            }
                            onCancel={this.onCancel}
                          />
                        )}
                      </TouchableOpacity>
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 10---------------------------------------------------*/}
                  <StepView
                    title="Step 10"
                    onNext={() => ({Isvalid: true})}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <Text style={{fontWeight: 'bold'}}>Comments</Text>
                      <View style={agendaStyles.commentsView}>
                        <TextInput
                          placeholder="Add Comments"
                          placeholderTextColor="grey"
                          textAlignVertical={'top'}
                          value={leavedata.comments}
                          onChangeText={(text) =>
                            this.handleComments(text, 'comments')
                          }
                          style={agendaStyles.commentText}
                          multiline={true}
                          numberOfLines={5}
                        />
                      </View>
                    </View>
                  </StepView>

                  {/*---------------------------------------------Step 11---------------------------------------------------*/}
                  <StepView
                    title="Step 11"
                    onNext={() => this.handleFinish()}
                    onJumpOver={'AddAgnda'}
                    onStartOver={() => this.handleReset()}>
                    <View style={{height: 'auto'}}>
                      <View style={{width: '97%'}}>
                        <Text style={agendaStyles.departingCenter}>
                          Departing the center at:{' '}
                          {moment(leavedata.scheduledDeparture).format(
                            'MM/DD hh:mm A',
                          )}
                        </Text>
                        <Text style={agendaStyles.travelBy2}>
                          Travel by {leavedata.departTransModeText} :{' '}
                          <Un>{leavedata.departTravelTime} minutes</Un>
                        </Text>
                        {leavedata.clientLeaveSchedules.map((schedule, key) => {
                          const travelBy =
                            schedule.interimTransMode &&
                            schedule.interimTravelTime &&
                            key < leavedata.clientLeaveSchedules?.length - 1 ? (
                              <Text style={agendaStyles.travleByMinutes}>
                                Travel by {schedule.interimTransModeText} :{' '}
                                <Un>{schedule.interimTravelTime} minutes</Un>
                              </Text>
                            ) : null;
                          return (
                            <View key={key} style={{paddingVertical: '1.2%'}}>
                              <Text style={agendaStyles.atFrom2}>
                                At <Un>{schedule.destinationText} </Un> from{' '}
                                <Un>
                                  {moment(schedule.startDate).format(
                                    'MM/DD hh:mm A',
                                  )}
                                </Un>{' '}
                                to{' '}
                                <Un>
                                  {moment(schedule.endDate).format(
                                    'MM/DD hh:mm A',
                                  )}
                                </Un>
                              </Text>
                              {travelBy}
                            </View>
                          );
                        })}
                        <Text style={agendaStyles.travelBy3}>
                          Travel By {leavedata.returnTransModeText} :{' '}
                          <Un>
                            {moment(leavedata.scheduledReturn).diff(
                              moment(
                                leavedata.clientLeaveSchedules[
                                  leavedata.clientLeaveSchedules?.length - 1
                                ].endDate,
                              ),
                              'minutes',
                            )}{' '}
                            minutes
                          </Un>
                        </Text>
                        <Text style={agendaStyles.departingCenter}>
                          Returning to the center (or to home) by{' '}
                          {moment(leavedata.scheduledReturn).format(
                            'MM/DD hh:mm A',
                          )}
                        </Text>
                      </View>
                    </View>
                  </StepView>
                </StepperContainer>
              </View>
              <TouchableOpacity
                style={{width: '6%'}}
                onPress={this.handleClientAllowLeavesModal}>
                <Image
                  source={Images.historyInfo}
                  style={{
                    height: hp('3%'),
                    width: wp('5%'),
                    resizeMode: 'contain',
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>
          {showModalAudit ? (
            <ClientAllowLeavesModal
              visible={showModalAudit}
              onClose={this.hideClientAllowLeavesModal}
              auth={auth}
            />
          ) : null}

          {/*----------------------------------------------Modal start---------------------------------------------------*/}

          <Modal visible={this.state.showModal} transparent={true}>
            <View style={agendaStyles.modalView1}>
              <View style={agendaStyles.modalView2}>
                <View style={agendaStyles.addEditView}>
                  <Text style={agendaStyles.addEdittext}>Add/Edit Agenda</Text>
                  <TouchableOpacity onPress={() => this.handleCloseModal()}>
                    <Image
                      source={Images.close}
                      style={agendaStyles.closeImage}
                    />
                  </TouchableOpacity>
                </View>
                <ScrollView
                  contentContainerStyle={{flexGrow: 1}}
                  keyboardShouldPersistTaps={'handled'}>
                  <KeyboardAvoidingView
                    behavior="position"
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 10}>
                    <View style={agendaStyles.modalStep1view}>
                      <StepperContainer submitButtonText={'Finish'}>
                        {/*----------------------------------------------Modal step 1---------------------------------------------------*/}
                        <StepView
                          title="Step 1"
                          onNext={() => this.handleModalNext(1)}
                          onJumpOver={'AddAgnda'}
                          orientation={'horizontal'}>
                          <View style={{height: 'auto'}}>
                            <Text style={{fontWeight: 'bold'}}>
                              Where are you going?
                            </Text>
                            <TouchableOpacity
                              style={agendaStyles.selectOption4}
                              onPress={() => this.destinationType()}>
                              {modalscheduledata.scheduleTypeText == '' ? (
                                <Text style={agendaStyles.selectOptionText4}>
                                  Select an Option
                                </Text>
                              ) : (
                                <Text>
                                  {' '}
                                  {this.state.globalCodes
                                    .filter(
                                      (x) =>
                                        (x.CategoryName === 'ScheduleType' ||
                                          x.CategoryName ===
                                            'DestinationType') &&
                                        !(
                                          x.CategoryName === 'ScheduleType' &&
                                          x.CodeName === 'Other'
                                        ) &&
                                        x.CodeName !== 'Meeting' &&
                                        x.CodeName !== 'Treatment',
                                    )
                                    .filter(
                                      (x) =>
                                        x.Id === modalscheduledata.scheduleType,
                                    )
                                    .map((item) => {
                                      return (
                                        <Text
                                          style={
                                            agendaStyles.modalFriendlyname
                                          }>
                                          {item.FriendlyName}
                                        </Text>
                                      );
                                    })}
                                </Text>
                              )}
                              <Image
                                source={Images.dropdownIcon}
                                style={agendaStyles.modalDropdown}
                              />
                            </TouchableOpacity>
                            {destinationType?.length !== 0 ? (
                              <DropDownModal
                                showDropdownModal={showDropdownModal}
                                selectedDropdownValue={(value) =>
                                  this.onModalChangeSelectedDropdown(
                                    value,
                                    'scheduleType',
                                  )
                                }
                                agendaData={destinationType}
                                onClose={() => this.hideAddAgendaModal()}
                              />
                            ) : null}
                            {destinationDetails !== null ? (
                              <View>
                                {destinationDetails?.length !== 0 &&
                                showInterimDestinationDetail ? (
                                  <View style={{height: 'auto'}}>
                                    <Text
                                      style={agendaStyles.modalDestinationText}>
                                      Destination
                                    </Text>
                                    <TouchableOpacity
                                      style={agendaStyles.selectOption5}
                                      onPress={() => this.Destination()}>
                                      <View style={{width: '80%'}}>
                                        {modalscheduledata.destinationText ==
                                        '' ? (
                                          <Text
                                            style={agendaStyles.selectText6}>
                                            Select an Option
                                          </Text>
                                        ) : (
                                          <Text
                                            style={agendaStyles.selectText6}>
                                            {modalscheduledata.destinationText}
                                          </Text>
                                        )}
                                      </View>

                                      <View style={agendaStyles.crossView}>
                                        <TouchableOpacity
                                          onPress={() =>
                                            this.clearDestinationModalNext()
                                          }>
                                          {destinationDetails?.length !== 1 &&
                                          modalscheduledata.destinationText !==
                                            '' ? (
                                            <Image
                                              source={Images.cross_icon}
                                              style={agendaStyles.crossImage}
                                            />
                                          ) : null}
                                        </TouchableOpacity>
                                        <Image
                                          source={Images.dropdownIcon}
                                          style={agendaStyles.modalDropIcon}
                                        />
                                      </View>
                                    </TouchableOpacity>
                                    <View style={{marginTop: 10}}>
                                      <Text>
                                        {modalscheduledata.destinationAddress}
                                      </Text>
                                    </View>

                                    {destinationData?.length !== 0 ? (
                                      <VehicleModal
                                        showDropdownModal={showDestinationModal}
                                        selectedDropdownValue={(value) =>
                                          this.onModalChangeDestination(value)
                                        }
                                        vehicleData={destinationData}
                                        onClose={() =>
                                          this.hideAddAgendaModal()
                                        }
                                      />
                                    ) : null}
                                  </View>
                                ) : null}
                              </View>
                            ) : (
                              <View>
                                <Text
                                  style={agendaStyles.modalDestinationText2}>
                                  Destination
                                </Text>
                                <TouchableOpacity
                                  style={agendaStyles.modalNoOption}>
                                  <View style={{width: '100%'}}>
                                    <Text
                                      style={[
                                        styles.textDropdownField,
                                        {color: '#7b8185'},
                                      ]}>
                                      No Options
                                    </Text>
                                  </View>
                                </TouchableOpacity>
                              </View>
                            )}
                          </View>
                        </StepView>

                        {/*----------------------------------------------Modal step 2---------------------------------------------------*/}
                        <StepView
                          title="Step 2"
                          onNext={() => this.handleModalNext(2)}
                          onJumpOver={'AddAgnda'}
                          orientation={'horizontal'}>
                          <View style={{height: 'auto'}}>
                            <Text style={{fontWeight: 'bold'}}>
                              How will you get to{' '}
                              {modalscheduledata.destinationText}?
                            </Text>
                            <TouchableOpacity
                              style={agendaStyles.selectOption4}
                              onPress={() => this.transportationMode()}>
                              {modalscheduledata.interimTransModeText == '' ? (
                                <Text style={agendaStyles.selectOptionText4}>
                                  Select an Option
                                </Text>
                              ) : (
                                <Text style={agendaStyles.selectOptionText4}>
                                  {this.state.globalCodes
                                    .filter(
                                      (x) =>
                                        x.CategoryName === 'TransportationMode',
                                    )
                                    .filter(
                                      (x) =>
                                        x.Id ===
                                        modalscheduledata.interimTransMode,
                                    )
                                    .map((item) => {
                                      return (
                                        <Text
                                          style={
                                            agendaStyles.modalFriendlyname
                                          }>
                                          {item.FriendlyName}
                                        </Text>
                                      );
                                    })}
                                </Text>
                              )}
                              <Image
                                source={Images.dropdownIcon}
                                style={agendaStyles.modalDropdown}
                              />
                            </TouchableOpacity>
                            {transportationMode?.length !== 0 ? (
                              <DropDownModal
                                showDropdownModal={showDropdownModal}
                                selectedDropdownValue={(value) =>
                                  this.onModalChangeSelectedDropdown(
                                    value,
                                    'interimTransMode',
                                  )
                                }
                                agendaData={transportationMode}
                                onClose={() => this.hideAddAgendaModal()}
                              />
                            ) : null}
                            {modalscheduledata.interimTransModeText == 'Car' &&
                            showDepartVehicleDetail === true ? (
                              <View style={{height: 'auto'}}>
                                <Text style={agendaStyles.modalDriverTetxt}>
                                  Vehicle
                                </Text>
                                <TouchableOpacity
                                  style={agendaStyles.modalvehicleDriver}
                                  onPress={() => this.transportationVehicle()}>
                                  {!modalscheduledata.interimTransVehicleText?.trim() ? (
                                    <Text
                                      style={agendaStyles.modalSelectOption1}>
                                      Select an Option
                                    </Text>
                                  ) : (
                                    <Text
                                      style={agendaStyles.modalSelectOption1}>
                                      {
                                        modalscheduledata.interimTransVehicleText
                                      }
                                    </Text>
                                  )}
                                  <Image
                                    source={Images.dropdownIcon}
                                    style={agendaStyles.modalDropIconImage}
                                  />
                                </TouchableOpacity>
                                {vehicleData?.length !== 0 ? (
                                  <VehicleModal
                                    showDropdownModal={showVehicleModal}
                                    selectedDropdownValue={(value) =>
                                      this.selectVehicle(
                                        value,
                                        'interimTransVehicle',
                                      )
                                    }
                                    vehicleData={vehicleData}
                                    onClose={() => this.hideAddAgendaModal()}
                                  />
                                ) : null}
                                <Text style={agendaStyles.modalDriverTetxt}>
                                  Driver
                                </Text>
                                <TouchableOpacity
                                  style={agendaStyles.modalvehicleDriver}
                                  onPress={() => this.transportationDriver()}>
                                  {!modalscheduledata.interimTransDriverText ? (
                                    <Text
                                      style={agendaStyles.modalSelectOption1}>
                                      Select an Option
                                    </Text>
                                  ) : (
                                    <Text
                                      style={agendaStyles.modalSelectOption1}>
                                      {modalscheduledata.interimTransDriverText}
                                    </Text>
                                  )}
                                  <Image
                                    source={Images.dropdownIcon}
                                    style={agendaStyles.modalDropIconImage}
                                  />
                                </TouchableOpacity>
                                {driverData.length !== 0 ? (
                                  <VehicleModal
                                    showDropdownModal={showDriverModal}
                                    selectedDropdownValue={(value) =>
                                      this.selectDriver(
                                        value,
                                        'interimTransDriver',
                                      )
                                    }
                                    vehicleData={driverData}
                                    onClose={() => this.hideAddAgendaModal()}
                                  />
                                ) : null}
                                <View style={{width: '97%'}}>
                                  <Text
                                    style={{
                                      fontWeight: '700',
                                      marginTop: '3%',
                                    }}>
                                    Note: If you do not have valid vehicle
                                    and/or driver information on file, your
                                    driver will be required to provide their
                                    license, registration and insurance
                                    information before you can sign out.
                                  </Text>
                                </View>
                              </View>
                            ) : null}
                          </View>
                        </StepView>

                        {/*----------------------------------------------Modal step 3---------------------------------------------------*/}
                        <StepView
                          title="Step 3"
                          onNext={() => this.handleModalNext(3)}
                          onJumpOver={'AddAgnda'}
                          orientation={'horizontal'}>
                          <View style={{height: 'auto'}}>
                            <Text style={{fontWeight: 'bold'}}>
                              What time will you arrive at{' '}
                              {modalscheduledata.destinationText}?
                            </Text>
                            <TouchableOpacity
                              style={agendaStyles.modalArrive}
                              onPress={() => this.setDateTime('date')}>
                              {this.state.modalaction === 'add' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.startDate_Date ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Date{' '}
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {moment(
                                        modalscheduledata.startDate_Date,
                                      ).format('MM/DD/YYYY')}{' '}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {this.state.modalaction === 'edit' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.startDate_Date ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Date{' '}
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {moment(
                                        modalscheduledata.startDate_Date,
                                      ).format('MM/DD/YYYY')}{' '}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {isDatePickerVisible && (
                                <CalenderPicker
                                  isDateVisible={isDatePickerVisible}
                                  mode={'date'}
                                  date={
                                    new Date(modalscheduledata.startDate_Date)
                                  }
                                  minimumDate={
                                    leavedata.clientLeaveSchedules[0]
                                      .endDate_Date
                                  }
                                  handleDateConfirm={(date) =>
                                    this.handleModalScheduleDateTimeControls(
                                      date,
                                      'date',
                                      'startDate_Date',
                                    )
                                  }
                                  onCancel={this.onCancel}
                                />
                              )}
                            </TouchableOpacity>

                            <TouchableOpacity
                              style={agendaStyles.modalSelectTime}
                              onPress={() => this.setDateTime('time')}>
                              {this.state.modalaction === 'add' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.startDate_Time ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Time
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {' '}
                                      {moment(
                                        modalscheduledata.startDate_Time,
                                      ).format('hh:mm A')}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {this.state.modalaction === 'edit' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.startDate_Time ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Time
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {' '}
                                      {moment(
                                        modalscheduledata.startDate_Time,
                                      ).format('hh:mm A')}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {isTimePickerVisible && (
                                <TimePicker
                                  isTimeVisible={isTimePickerVisible}
                                  mode={'time'}
                                  CurrentTimeValue={
                                    new Date(modalscheduledata.startDate_Time)
                                  }
                                  handleTimeConfirm={(time) =>
                                    this.handleModalScheduleDateTimeControls(
                                      time,
                                      'time',
                                      'startDate_Time',
                                    )
                                  }
                                  onCancel={this.onCancel}
                                />
                              )}
                            </TouchableOpacity>
                          </View>
                        </StepView>

                        {/*----------------------------------------------Modal step 4---------------------------------------------------*/}
                        <StepView
                          title="Step 4"
                          onNext={() => this.handleModalNext(4)}
                          onJumpOver={'AddAgnda'}
                          orientation={'horizontal'}>
                          <View style={{height: 'auto'}}>
                            <Text style={{fontWeight: 'bold'}}>
                              What time will you be leaving{' '}
                              {modalscheduledata.destinationText}?
                            </Text>
                            <TouchableOpacity
                              style={agendaStyles.modalSelectDateView}
                              onPress={() => this.setDateTime('date')}>
                              {this.state.modalaction === 'add' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.endDate_Date ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Date{' '}
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {moment(
                                        modalscheduledata.endDate_Date,
                                      ).format('MM/DD/YYYY')}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {this.state.modalaction === 'edit' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.endDate_Date ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Date{' '}
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {moment(
                                        modalscheduledata.endDate_Date,
                                      ).format('MM/DD/YYYY')}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {isDatePickerVisible && (
                                <CalenderPicker
                                  isDateVisible={isDatePickerVisible}
                                  mode={'date'}
                                  date={
                                    new Date(modalscheduledata.endDate_Date)
                                  }
                                  minimumDate={modalscheduledata.startDate}
                                  handleDateConfirm={(date) =>
                                    this.handleModalScheduleDateTimeControls(
                                      date,
                                      'date',
                                      'endDate_Date',
                                    )
                                  }
                                  onCancel={this.onCancel}
                                />
                              )}
                            </TouchableOpacity>

                            <TouchableOpacity
                              style={agendaStyles.modaleSelectTimeView}
                              onPress={() => this.setDateTime('time')}>
                              {this.state.modalaction === 'add' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.endDate_Time ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Time
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {moment(
                                        modalscheduledata.endDate_Time,
                                      ).format('hh:mm A')}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {this.state.modalaction === 'edit' ? (
                                <Text style={agendaStyles.modalSelectDate}>
                                  {!modalscheduledata.endDate_Time ? (
                                    <Text style={agendaStyles.modalStartDate}>
                                      Select Time
                                    </Text>
                                  ) : (
                                    <Text style={agendaStyles.modalStartDate}>
                                      {moment(
                                        modalscheduledata.endDate_Time,
                                      ).format('hh:mm A')}
                                    </Text>
                                  )}
                                </Text>
                              ) : null}
                              {isTimePickerVisible && (
                                <TimePicker
                                  isTimeVisible={isTimePickerVisible}
                                  mode={'time'}
                                  CurrentTimeValue={
                                    new Date(modalscheduledata.endDate_Time)
                                  }
                                  handleTimeConfirm={(time) =>
                                    this.handleModalScheduleDateTimeControls(
                                      time,
                                      'time',
                                      'endDate_Time',
                                    )
                                  }
                                  onCancel={this.onCancel}
                                />
                              )}
                            </TouchableOpacity>
                          </View>
                        </StepView>

                        {/*----------------------------------------------Modal step 5---------------------------------------------------*/}
                        <StepView
                          title="Step 5"
                          onNext={() => this.handleModalFinish()}
                          onJumpOver={'AddAgnda'}
                          orientation={'horizontal'}>
                          <View style={{height: 'auto'}}>
                            <Text style={{fontWeight: 'bold'}}>Comments</Text>
                            <View style={agendaStyles.modalCommentView}>
                              <TextInput
                                placeholder="Add Comments"
                                placeholderTextColor="grey"
                                textAlignVertical={'top'}
                                value={modalscheduledata.comments}
                                onChangeText={(text) =>
                                  this.onModalChangeHandleComments(
                                    text,
                                    'comments',
                                  )
                                }
                                style={agendaStyles.modalCommentStyle}
                                multiline={true}
                                numberOfLines={5}
                              />
                            </View>
                          </View>
                        </StepView>
                      </StepperContainer>
                    </View>
                  </KeyboardAvoidingView>
                </ScrollView>
              </View>
            </View>
          </Modal>

          {/*----------------------------------------------Modal ends---------------------------------------------------*/}
        </KeyboardAwareScrollView>

        <FlashMessage position="top" />
      </SafeAreaView>
    );
  }
}

const agendaStyles = StyleSheet.create({
  noOptionsView: {
    height: hp('4.5%'),
    width: '97%',
    marginTop: '1%',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
  },
  selectOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4.5%'),
    width: '97%',
    marginTop: '1%',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
  },
  text1: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  text2: {
    fontSize: hp('1.8%'),
    paddingLeft: '5%',
  },
  friendlyNameText: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  dropDownImage: {
    height: hp('4.5%'),
    width: wp('7%'),
    resizeMode: 'contain',
  },
  driverVehicle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4.5%'),
    width: '97%',
    marginTop: '1%',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
  },
  selectDateView: {
    height: hp('4%'),
    width: '93%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '3%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  selectTimeView: {
    height: hp('4%'),
    width: '93%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '5%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  selectDate2: {
    height: hp('4%'),
    width: '97%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '2%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  selectTime2: {
    height: hp('4%'),
    width: '97%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '5%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  commentsView: {
    height: hp('15%'),
    width: '97%',
    borderRadius: 3,
    borderWidth: 0.7,
    borderColor: 'silver',
    marginTop: '3%',
  },
  commentText: {
    textAlign: 'justify',
    fontSize: hp('1.9%'),
    height: hp('15%'),
    padding: '3%',
  },
  departingView: {
    height: 'auto',
    width: '100%',
    paddingHorizontal: '1%',
  },
  departingText: {
    fontWeight: 'bold',
    fontSize: hp('1.75%'),
    paddingHorizontal: '2%',
    paddingVertical: '1.2%',
  },
  travelByText: {
    fontSize: hp('1.75%'),
    paddingHorizontal: '2%',
    paddingVertical: '1.2%',
    backgroundColor: '#F3F3F3',
  },
  travleByMinutes: {
    fontSize: hp('1.75%'),
    paddingHorizontal: '2%',
    paddingVertical: '1.2%',
    backgroundColor: '#F3F3F3',
  },
  fromTime: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: '1.2%',
  },
  fromTimeText: {
    fontSize: hp('1.75%'),
    paddingLeft: '2%',
  },
  deleteEdit: {
    height: hp('2.3%'),
    width: wp('5.2%'),
    resizeMode: 'contain',
  },
  returningText: {
    fontWeight: 'bold',
    fontSize: hp('1.75%'),
    paddingHorizontal: '2%',
    paddingVertical: '1.2%',
    backgroundColor: '#F3F3F3',
  },
  selectDate3: {
    height: hp('4%'),
    width: '97%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '3%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  selectTime3: {
    height: hp('4%'),
    width: '97%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '5%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  departingCenter: {
    fontWeight: 'bold',
    fontSize: hp('1.75%'),
    paddingHorizontal: '2%',
    paddingVertical: '1.2%',
  },
  travelBy2: {
    fontSize: hp('1.75%'),
    paddingHorizontal: '2%',
    paddingVertical: '1.2%',
    backgroundColor: '#F3F3F3',
  },
  atFrom2: {
    fontSize: hp('1.75%'),
    paddingLeft: '2%',
  },
  travelBy3: {
    fontSize: hp('1.75%'),
    paddingLeft: '2%',
    paddingVertical: '1.2%',
    backgroundColor: '#F3F3F3',
  },
  modalView1: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView2: {
    height: hp('75%'),
    width: wp('90%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  addEditView: {
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '5%',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  addEdittext: {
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
  modalStep1view: {
    height: hp('65%'),
    paddingHorizontal: '3.5%',
    paddingTop: '4%',
    paddingBottom: '2%',
  },
  selectOption4: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4.5%'),
    width: '97%',
    marginTop: '1%',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
  },
  selectOptionText4: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  modalFriendlyname: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  modalDropdown: {
    height: hp('4.5%'),
    width: wp('7%'),
    resizeMode: 'contain',
  },
  modalDestinationText: {
    fontWeight: 'bold',
    marginVertical: '3%',
  },
  selectOption5: {
    height: hp('4.5%'),
    width: '97%',
    flexDirection: 'row',
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
  },
  selectText6: {
    fontSize: hp('1.8%'),
    paddingLeft: '3%',
  },
  crossView: {
    width: '20%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  crossImage: {
    height: hp('4.2%'),
    width: wp('5.5%'),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  modalDropIcon: {
    height: hp('4.5%'),
    width: wp('7%'),
    resizeMode: 'contain',
  },
  modalDestinationText2: {
    fontWeight: 'bold',
    marginVertical: '3%',
  },
  modalNoOption: {
    height: hp('4.5%'),
    width: '97%',
    marginTop: '1%',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
  },
  modalvehicleDriver: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4.5%'),
    width: '97%',
    marginTop: '1%',
    borderBottomWidth: 1,
    borderBottomColor: 'silver',
  },
  modalSelectOption1: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  modalDropIconImage: {
    height: hp('4.5%'),
    width: wp('7%'),
    resizeMode: 'contain',
  },
  modalDriverTetxt: {
    fontWeight: 'bold',
    marginTop: '3%',
  },
  modalArrive: {
    height: hp('4%'),
    width: '93%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '3%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  modalSelectDate: {
    fontSize: hp('1.8%'),
    paddingLeft: '5%',
  },
  modalStartDate: {
    fontSize: hp('1.8%'),
    paddingLeft: '5%',
  },
  modalSelectTime: {
    height: hp('4%'),
    width: '93%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '5%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  modalSelectDateView: {
    height: hp('4%'),
    width: '97%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '2%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  modaleSelectTimeView: {
    height: hp('4%'),
    width: '97%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: '5%',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  modalCommentView: {
    height: hp('15%'),
    width: '97%',
    borderRadius: 3,
    borderWidth: 0.7,
    borderColor: 'silver',
    marginTop: '3%',
  },
  modalCommentStyle: {
    textAlign: 'justify',
    fontSize: hp('1.9%'),
    height: hp('15%'),
    padding: '3%',
  },
});
