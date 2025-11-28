import React, { Component } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  SafeAreaView,
  BackHandler,
  ImageBackground,
  Platform,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import Header from '../../shared/components/ui/header';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import FormatDateTime from '../../shared/components/functional/date-time-formatter';
import { AppStorage, key } from '../../services/async-storage';
import moment from 'moment';
import ApiLoader from '../../shared/components/ui/api-loader';
import { apiService } from '../../services/api.service';
import { Card } from 'react-native-elements';
import CalenderPicker from '../../shared/components/functional/calender-picker';
import DropDownPicker from '../../containers/account/Dropdown';
import AgendaDetailModal from '../../shared/components/ui/modal/agenda-modal';
import TreatmentDetailModal from '../../shared/components/ui/modal/treatmentgroupdetail-modal';
import MeetingModal from '../../shared/components/ui/modal/meeting-modal';
import HistoryModal from '../../shared/components/ui/modal/agenda-index-history-modal';
import CopyAgendaRequestModal from '../../shared/components/ui/modal/copyagenda_modal';
import { styles } from '../../assets/global-css/agenda';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Images } from '../../assets/Images';

var CurrentDate = new Date();
var startDate = new Date(CurrentDate);
startDate.setDate(startDate.getDate() - 7);

export default class Agenda extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      today: new Date(),
      lastWeek: startDate,
      maxDays: moment(CurrentDate).add(30, 'd').toDate(),
      ClientId: '',
      FilterAgendas: [],
      FilterAgendasDropdownData: [],
      selectedStartDate: '',
      selectedEndDate: '',
      isLoading: false,
      showDateTimeModal: false,
      startDate: '',
      endDate: '',
      showEndDateTimeModal: false,
      showModalAgenda: false,
      modalAgendaDetail: '',
      showMeetingModal: false,
      meetingData: '',
      showTreatmentModal: false,
      treatmentData: '',
      limit: 5,
      page: 1,
      AgendaArr: [],
      AgendaArray: [],
      loadMore: false,
      showHistoryModal: false,
      modelAuditClientLeaveDetail: [],
      CopyAgendaRequestModalData: {},
      showCopyAgendaRequestModal: false,
      defaultValue: null,
      destinationAddress: [],
      destAddressList: [],
      AgendaRequestEnabled: '',
    };
  }

  toggleLoader = loading => {
    this.setState({ isLoading: loading });
  };

  componentWillUnmount() {
    this.backHandler?.remove();
    this.focusBackHandler?.remove();
    this.focusListener();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }

  componentDidMount = async () => {
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        let touchableInactive = false;
        if (!touchableInactive) {
          this.touchableInactive = true;
          if (this.focusBackHandler) {
            this.focusBackHandler.remove();
          }
          this.focusBackHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            this.handleBackButtonClick.bind(this),
          ); // do stuff
        }
        this.initialAgendaData();
        var currentDate = moment(new Date()).format('MM/DD/YYYY'); //Current Date
        var lastDate = moment(new Date()).add(3, 'day').format('MM/DD/YYYY'); //3-days

        this.handleFilter(currentDate, lastDate);
        let loginResponse = await AppStorage.getToken();

        if (loginResponse.data.EnableAgendaRequests === undefined) {
          this.setState({
            AgendaRequestEnabled: 'Y',
          });
        } else {
          this.setState({
            AgendaRequestEnabled: loginResponse.data.EnableAgendaRequests,
          });
        }
      },
    );
  };

  dateConvert = date => {
    const splitDate = date.split('/');
    const newDate1 = `${splitDate[2]}-${splitDate[0]}-${splitDate[1]}`;
    const newDate = new Date(newDate1);
    return newDate;
  };
  initialAgendaData = async () => {
    const getLabel = await AppStorage.getAgendaFilterLabel();
    if (getLabel == null) {
      this.setState({ defaultValue: null });
    }
    this.controller.close();
    var currentDate = moment(new Date()).format('MM/DD/YYYY'); //Current Date
    var lastDate = moment(new Date()).add(3, 'day').format('MM/DD/YYYY'); //3-days ahead

    try {
      let respo_storage = await AppStorage.getToken();
      this.setState({ ClientId: respo_storage.data.ClientId });
      const value = await AsyncStorage.getItem('ACCESS_TOKEN');
      if (value !== null) {
        response = JSON.parse(value);

        startDate = response.selectedStartDate;
        endDate = response.selectedEndDate;
        this.setState({
          startDate: startDate,
          endDate: endDate,
          selectedStartDate: response.selectedStartDatee,
          selectedEndDate: response.selectedEndDate,
        });

        console.log('here is dates==?', startDate, endDate);
        this.getAgendas(startDate, endDate);
      } else {
        this.setState({ startDate: currentDate, endDate: lastDate });
        console.log('ye j==?', currentDate, lastDate);
        this.getAgendas(currentDate, lastDate);
      }
    } catch (error) {
      // Error retrieving data
    }
  };

  //get-Agenda-details
  getAgendas = async (startDate, endDate) => {
    this.toggleLoader(true);
    const { ClientId, FilterAgendasDropdownData } = this.state;
    FilterAgendasDropdownData.length = 0;
    this.state.AgendaArr = [];
    this.state.AgendaArray = [];
    this.state.page = 1;
    let data = { Clientid: ClientId, Start: startDate, End: endDate };
    console.log('Dattaaa', data);

    if (!ClientId) {
      console.log('Dattaaa', ClientId);
      return;
    }
    apiService.post('GETAGENDAFORDATERANGE', data).then(
      response => {
        console.log('responseeeeee GETAGENDAFORDATERANGE', response?.data);
        if (response.status == 200) {
          let filterAgenda = response.data.FilterAgendas;
          this.setState({ FilterAgendas: filterAgenda });
          const { FilterAgendas } = this.state;
          console.log('FilterAgendas is here', FilterAgendas);
          if (response.data.FilterAgendas) {
            console.log('you r here ', response?.data?.FilterAgendas);
            this.paginate(
              response?.data?.FilterAgendas,
              this.state.page,
              this.state.limit,
            );
            FilterAgendasDropdownData.push({
              label: 'Scheduled Departure - Ascending',
              value: FilterAgendas,
            });
            FilterAgendasDropdownData.push({
              label: 'Scheduled Departure - Descending',
              value: FilterAgendas,
            });
            FilterAgendasDropdownData.push({
              label: 'Scheduled Return - Ascending',
              value: FilterAgendas,
            });
            FilterAgendasDropdownData.push({
              label: 'Scheduled Return - Descending',
              value: FilterAgendas,
            });
            this.toggleLoader(false);
          } else {
            this.toggleLoader(false);
          }
        }
      },
      error => {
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

  // -------------Filter-Button--------
  handleFilter = (selectedStartDate, selectedEndDate) => {
    let data = {
      selectedStartDate: selectedStartDate,
      selectedEndDate: selectedEndDate,
    };

    AsyncStorage.setItem('ACCESS_TOKEN', JSON.stringify(data), err => {
      if (err) {
        throw err;
      }
      console.log('datadata date ', data);
    }).catch(err => {
      console.log('error is: ' + err);
    });
    this.getAgendas(selectedStartDate, selectedEndDate);
  };
  // -------------Start-Date-Picker--------
  showDateTimePicker = () => {
    this.setState({ showDateTimeModal: true });
    // Alert?.alert('okay', 'clicked');
  };

  hideDatePicker = () => {
    this.setState({ showDateTimeModal: false });
  };

  handleConfirm = date => {
    this.state.startDate = moment(date).format('MM/DD/YYYY');
    this.setState({ showDateTimeModal: false });
  };

  // -------------End-Date-Picker--------
  showEndDateModal = () => {
    this.setState({ showEndDateTimeModal: true });
  };
  hideEndDatePicker = () => {
    this.setState({ showEndDateTimeModal: false });
  };
  handleConfirmEndDate = date => {
    this.state.endDate = moment(date).format('MM/DD/YYYY');
    this.setState({ showEndDateTimeModal: false });
  };

  // -------------Dropdown-Sorting--------
  agendaDetailPicker = async (agendaLabel, agendaData) => {
    AppStorage.saveKey(key.GET_AGENDA_LABEL, JSON.stringify(agendaLabel)).then(
      () => {},
    );
    this.state.AgendaArray = [];
    if (agendaLabel == 'Scheduled Departure - Ascending') {
      console.log('you r here 2', { agendaData, agendaLabel });
      this.setState({
        AgendaArray: agendaData.sort((a, b) =>
          a.ScheduledDeparture > b.ScheduledDeparture ? 1 : -1,
        ),
      });
    } else if (agendaLabel == 'Scheduled Departure - Descending') {
      console.log('you r here 4');
      this.setState({
        AgendaArray: agendaData.sort((a, b) =>
          a.ScheduledDeparture < b.ScheduledDeparture ? 1 : -1,
        ),
      });
    } else if (agendaLabel == 'Scheduled Return - Ascending') {
      console.log('you r here 3');
      this.setState({
        AgendaArray: agendaData.sort((a, b) =>
          a.ScheduledReturn > b.ScheduledReturn ? 1 : -1,
        ),
      });
    } else if (agendaLabel == 'Scheduled Return - Descending') {
      console.log('you r here 5');
      this.setState({
        AgendaArray: agendaData.sort((a, b) =>
          a.ScheduledReturn < b.ScheduledReturn ? 1 : -1,
        ),
      });
    }
  };

  openAgendaModal = AgendaData => {
    this.toggleLoader(true);
    if (AgendaData.Type == 'Leave') {
      let data = {
        LeaveId: AgendaData.Id,
        AgendaSource: AgendaData.AgendaSource,
      };
      apiService.post('GETCLIENTLEAVEWITHSCHEDULES', data).then(
        response => {
          console.log('Dattttttttt', response);
          if (response.status == 200) {
            this.setState({
              showModalAgenda: true,
              modalAgendaDetail: response.data,
            });
            this.toggleLoader(false);
          }
        },
        error => {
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
    } else if (AgendaData.Type == 'Meetings') {
      apiService.post('GETCLIENTMEETINGDETAIL', { Id: AgendaData.Id }).then(
        response => {
          console.log('Dattttttttt', response);
          if (response.status == 200) {
            this.setState({
              showMeetingModal: true,
              meetingData: response.data.clientMeetingDetail,
            });
            this.toggleLoader(false);
          }
        },
        error => {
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
    } else {
      apiService.post('GETTREATMENTGROUPDETAIL', { Id: AgendaData.Id }).then(
        response => {
          console.log('Dattttttttt', response);
          if (response.status == 200) {
            this.setState({
              showTreatmentModal: true,
              treatmentData: response.data.treatmentGroupDetail,
            });
            this.toggleLoader(false);
          }
        },
        error => {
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

  openCopyAgendaRequestModal = data => {
    this.setState({
      showCopyAgendaRequestModal: true,
      CopyAgendaRequestModalData: {
        ...this.state.CopyAgendaRequestModalData,
        agendaId: data.Id,
        scheduledDate: data.ScheduledDeparture,
        agendasource: data.AgendaSource,
      },
    });
  };

  closeAgendaDetailModal = () => {
    this.setState({ showModalAgenda: false, modelAgendaDetail: '' });
  };
  closeMeetingModal = () => {
    this.setState({ showMeetingModal: false, clientLeaveWithSchedules: '' });
  };
  closeTreatmentModal = () => {
    this.setState({ showTreatmentModal: false, treatmentData: '' });
  };

  onScrollHandler = () => {
    this.paginate(this.state.FilterAgendas, this.state.page, this.state.limit);
  };

  paginate = async (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size,
    );
    if (array?.length !== 0) {
      //     this.state.AgendaArr.push(...loadMoreData)

      this.state.AgendaArr.push(...array);
      let getDropdownLabel = await AppStorage.getAgendaFilterLabel();
      if (getDropdownLabel !== null) {
        this.agendaDetailPicker(getDropdownLabel, this.state.AgendaArr);
      } else {
        console.log('you r here 1', { array });
        this.state.AgendaArray.push(...array);
      }
      this.setState({ page: this.state.page + 1, loadMore: false });
    } else {
      this.setState({ loadMore: false });
    }
  };

  _renderFooter = () => {
    if (!this.state.loadMore) return null;
    else {
      return (
        <View style={{ width: '100%', height: '100%' }}>
          {/* <ActivityIndicator animating size="large" color="#0288d5" /> */}
        </View>
      );
    }
  };

  showAuditAgendaModal = item => {
    let data = {
      KeyId: item.Id,
      AgendaSource: item.AgendaSource,
      Source: 'Audit_ClientLeaves',
    };
    this.toggleLoader(true);
    console.log('data', data);
    apiService.post('GETAUDITDETAILS', data).then(
      response => {
        console.log('Dattttttttt', response);
        if (response.status == 200) {
          console.log('Agenda history', response.data);
          // if(response.data.AuditClientLeave!=null){
          this.setState({
            modelAuditClientLeaveDetail: response.data.AuditClientLeave,
          });
          this.setState({
            showHistoryModal: true,
          });
          this.toggleLoader(false);
          // }
          // else{
          //   console.log("no client leave ")
          //   this.toggleLoader(false);
          // }
        }
      },
      error => {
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

  closeCopyAgendaRequestModal = () => {
    this.setState({ showCopyAgendaRequestModal: false });
  };
  hideHistoryModal = () => {
    this.setState({
      showHistoryModal: false,
    });
  };

  editAgenda = editAgendaData => {
    let selectedDate = new Date();
    this.props.navigation.navigate('AddAgenda', {
      editAgndaData: editAgendaData,
      selectDate: selectedDate,
      action: 'EditAgenda',
    });
  };

  navigateTo = () => {
    // alert("Plus button pressed")
    this.controller.close();
    this.props.navigation.navigate('AddAgenda', {
      editAgndaData: '',
      selectDate: this.state.selectedDate,
      action: 'AddAgnda',
    });
  };
  render() {
    const {
      isLoading,
      showDateTimeModal,
      Time,
      startDate,
      endDate,
      AgendaArray,
      showHistoryModal,
      showEndDateTimeModal,
      FilterAgendasDropdownData,
      modelAuditClientLeaveDetail,
      showCopyAgendaRequestModal,
      CopyAgendaRequestModalData,
      lastWeek,
      maxDays,
      AgendaRequestEnabled,
    } = this.state;
    // console.log('AgendaArray_______>>>>', AgendaArray);

    console.log('new Date()', startDate, endDate);

    const uniqueAgendaArray = Array.from(
      new Set(AgendaArray.map(a => JSON.stringify(a))),
    ).map(s => JSON.parse(s));

    console.log('Agenda Index uniqueAgendaArray', {
      uniqueAgendaArray,
      AgendaArray,
    });
    return (
      <SafeAreaView style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />

        <View style={styles.viewHeader}>
          <Header
            drawerIcon={true}
            messageIcon={true}
            bellIcon={true}
            navigation={this.props.navigation}
          />
        </View>
        <View style={styles.innerContainer}>
          {Platform.OS == 'ios' ? (
            <View style={styles.linearGradMainView}>
              <ImageBackground
                source={Images.gradient}
                style={styles.linearGradView}
              >
                <View style={styles.startEndDateMainView}>
                  <View style={styles.DateMainView}>
                    <View style={styles.viewStartDate}>
                      <Text style={styles.textDate}>Start Date</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.touchableStartDatePicker}
                      onPress={() => this.showDateTimePicker()}
                    >
                      <Image
                        source={Images.calendar}
                        style={styles.dateImage}
                      />
                      <Text style={styles.selectedDate}>
                        {this.state.startDate}
                      </Text>
                    </TouchableOpacity>
                    <CalenderPicker
                      isDateVisible={showDateTimeModal}
                      mode={'date'}
                      date={this.dateConvert(startDate)}
                      handleDateConfirm={this.handleConfirm}
                      onCancel={this.hideDatePicker}
                    />
                  </View>
                  <View style={styles.DateMainView}>
                    <View style={styles.viewEnd}>
                      <Text style={styles.textDate}>End Date</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.touchableEndDatePicker}
                      onPress={() => this.showEndDateModal()}
                    >
                      <Image
                        source={Images.calendar}
                        style={styles.dateImage}
                      />
                      <Text style={styles.selectedDate}>{endDate}</Text>
                    </TouchableOpacity>
                    <CalenderPicker
                      isDateVisible={showEndDateTimeModal}
                      mode={'date'}
                      date={this.dateConvert(endDate)}
                      handleDateConfirm={this.handleConfirmEndDate}
                      onCancel={this.hideEndDatePicker}
                    />
                  </View>
                </View>
                <View style={styles.viewDropdownFil}>
                  <DropDownPicker
                    items={this.state.FilterAgendasDropdownData}
                    placeholder={'Sorting'}
                    defaultValue={this.state.defaultValue}
                    containerStyle={styles.dropdownContainerSty}
                    itemStyle={styles.dropdownItemStyle}
                    onChangeItem={item =>
                      this.agendaDetailPicker(item.label, item.value)
                    }
                    dropDownStyle={styles.dropdownSty}
                    dropDownMaxHeight={250}
                    labelStyle={styles.dropdownLabelSty}
                    searchableError={() => <Text>No record found</Text>}
                    controller={instance => (this.controller = instance)}
                  />

                  <TouchableOpacity
                    style={styles.TouchableFilterBtn}
                    onPress={() =>
                      this.handleFilter(
                        this.state.startDate,
                        this.state.endDate,
                      )
                    }
                  >
                    <Text style={styles.textFilterBtn}>Filter</Text>
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            </View>
          ) : (
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              colors={['#fc00ff', '#00dbde']}
              style={styles.linearGradMainView}
            >
              <View style={styles.startEndDateMainView}>
                <View style={styles.DateMainView}>
                  <View style={styles.viewStartDate}>
                    <Text style={styles.textDate}>Start Date</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.touchableStartDatePicker}
                    onPress={() => this.showDateTimePicker()}
                  >
                    <Image source={Images.calendar} style={styles.dateImage} />
                    <Text style={styles.selectedDate}>
                      {this.state.startDate}
                    </Text>
                  </TouchableOpacity>

                  <CalenderPicker
                    isDateVisible={showDateTimeModal}
                    mode={'date'}
                    date={this.dateConvert(startDate)}
                    handleDateConfirm={this.handleConfirm}
                    onCancel={this.hideDatePicker}
                  />
                </View>

                <View style={styles.DateMainView}>
                  <View style={styles.viewEndDate}>
                    <Text style={styles.textDate}>End Date</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.touchableEndDatePicker}
                    onPress={() => this.showEndDateModal()}
                  >
                    <Image source={Images.calendar} style={styles.dateImage} />
                    <Text style={styles.selectedDate}>
                      {this.state.endDate}
                    </Text>
                  </TouchableOpacity>

                  <CalenderPicker
                    isDateVisible={showEndDateTimeModal}
                    mode={'date'}
                    date={this.dateConvert(endDate)}
                    handleDateConfirm={this.handleConfirmEndDate}
                    onCancel={this.hideEndDatePicker}
                  />
                </View>
              </View>
              <View style={styles.viewDropdownFil}>
                <DropDownPicker
                  defaultValue={'Selected'}
                  items={FilterAgendasDropdownData}
                  placeholder={'Sorting'}
                  // defaultValue={this.state.defaultValue}
                  containerStyle={styles.dropdownContainerSty}
                  itemStyle={styles.dropdownItemStyle}
                  onChangeItem={item =>
                    this.setState({ defaultValue: item.value }, () =>
                      this.agendaDetailPicker(item.label, item.value),
                    )
                  }
                  dropDownStyle={styles.dropdownSty}
                  dropDownMaxHeight={350}
                  labelStyle={styles.dropdownLabelSty}
                  searchableError={() => <Text>No record found</Text>}
                  controller={instance => (this.controller = instance)}
                />
                <TouchableOpacity
                  style={styles.TouchableFilterBtn}
                  onPress={() => this.handleFilter(startDate, endDate)}
                >
                  <Text style={styles.textFilterBtn}>Filter</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          )}
          <View style={styles.viewFlatList}>
            {AgendaArray?.length > 0 ? (
              <FlatList
                data={uniqueAgendaArray}
                keyExtractor={(item, index) => index.toString()}
                style={styles.flatListSty}
                renderItem={({ item, index }) => {
                  const itemValue = moment(item.ScheduledDeparture).format(
                    'YYYY-MM-DD HH:mm:ss',
                  );
                  const todayValue = moment().format('YYYY-MM-DD HH:mm:ss');
                  const dateTime = moment(itemValue).isAfter(todayValue);
                  return (
                    <View>
                      <Text>fgcfhjk</Text>
                    </View>
                    // <Card>
                    //   <View style={styles.viewCardTitle}>
                    //     <Text>{item.LeaveTypeDesc}</Text>
                    //   </View>

                    //   <View style={styles.viewCardTitle}>
                    //     <Text>
                    //       Depart:{' '}
                    //       <FormatDateTime
                    //         date={item.ScheduledDeparture}
                    //         format={'MM/DD'}
                    //       />{' '}
                    //       <FormatDateTime
                    //         date={item.ScheduledDeparture}
                    //         format={'hh:mm A'}
                    //       />
                    //       {'\n'}
                    //       Return:{' '}
                    //       <FormatDateTime
                    //         date={item.ScheduledReturn}
                    //         format={'MM/DD'}
                    //       />{' '}
                    //       <FormatDateTime
                    //         date={item.ScheduledReturn}
                    //         format={'hh:mm A'}
                    //       />
                    //     </Text>
                    //   </View>

                    //   <View style={styles.viewCardTitle}>
                    //     <Text>
                    //       Status: {item.RequestStatusDesc || 'Approved'}
                    //     </Text>
                    //   </View>
                    //   <View style={styles.viewCardTitle}>
                    //     {item.Type == 'Leave' ? (
                    //       <View style={styles.viewLeaveType}>
                    //         {(item.RequestStatusName == 'Deny' ||
                    //           item.RequestStatusName == 'Pending') &&
                    //           AgendaRequestEnabled === 'Y' &&
                    //           dateTime && (
                    //             <TouchableOpacity
                    //               style={styles.touchableActionIcon}
                    //               onPress={() => this.editAgenda(item)}
                    //             >
                    //               <View style={styles.viewStyle}>
                    //                 <Image
                    //                   source={Images.edit}
                    //                   style={styles.actionIcon}
                    //                 />
                    //                 <Text>Edit</Text>
                    //               </View>
                    //             </TouchableOpacity>
                    //           )}
                    //         {item.RequestStatusName !== 'Deny' &&
                    //           item.RequestStatusName !== 'Pending' &&
                    //           AgendaRequestEnabled === 'Y' && (
                    //             <TouchableOpacity
                    //               style={styles.touchableActionIcon}
                    //               onPress={() =>
                    //                 this.openCopyAgendaRequestModal(item)
                    //               }
                    //             >
                    //               <View style={styles.viewStyle}>
                    //                 <Image
                    //                   source={Images.copy}
                    //                   style={styles.actionIcon}
                    //                 />
                    //                 <Text>Copy</Text>
                    //               </View>
                    //             </TouchableOpacity>
                    //           )}
                    //         <TouchableOpacity
                    //           style={styles.touchableActionIcon}
                    //           onPress={() => this.openAgendaModal(item)}
                    //         >
                    //           <View style={styles.viewStyle}>
                    //             <Image
                    //               source={Images.information}
                    //               style={styles.actionIcon}
                    //             />
                    //             <Text>Details</Text>
                    //           </View>
                    //         </TouchableOpacity>
                    //         {item.RequestStatusName ? (
                    //           <TouchableOpacity
                    //             onPress={() => this.showAuditAgendaModal(item)}
                    //             style={styles.touchableActionIcon}
                    //           >
                    //             <View style={styles.viewStyle}>
                    //               <Image
                    //                 source={Images.history}
                    //                 style={styles.actionIcon}
                    //               />
                    //               <Text>History</Text>
                    //             </View>
                    //           </TouchableOpacity>
                    //         ) : null}
                    //       </View>
                    //     ) : item.Type == 'Meetings' ? (
                    //       <TouchableOpacity
                    //         style={{ width: '100%' }}
                    //         onPress={() => this.openAgendaModal(item)}
                    //       >
                    //         <View style={styles.viewStyle}>
                    //           <Image
                    //             source={Images.information}
                    //             style={styles.actionIcon}
                    //           />
                    //           <Text>Details</Text>
                    //         </View>
                    //       </TouchableOpacity>
                    //     ) : (
                    //       <TouchableOpacity
                    //         style={{ width: '100%' }}
                    //         onPress={() => this.openAgendaModal(item)}
                    //       >
                    //         <View style={styles.viewStyle}>
                    //           <Image
                    //             source={Images.information}
                    //             style={styles.actionIcon}
                    //           />
                    //           <Text>Details</Text>
                    //         </View>
                    //       </TouchableOpacity>
                    //     )}
                    //   </View>
                    //   {console.log(
                    //     'modelAuditClientLeaveDetail',
                    //     modelAuditClientLeaveDetail,
                    //   )}
                    //   {showHistoryModal ? (
                    //     <HistoryModal
                    //       showHistoryModal={showHistoryModal}
                    //       data={modelAuditClientLeaveDetail}
                    //       onClose={this.hideHistoryModal}
                    //     />
                    //   ) : null}
                    //   {showCopyAgendaRequestModal ? (
                    //     <CopyAgendaRequestModal
                    //       showModal={showCopyAgendaRequestModal}
                    //       agendaId={CopyAgendaRequestModalData.agendaId}
                    //       scheduledDate={
                    //         CopyAgendaRequestModalData.scheduledDate
                    //       }
                    //       agendasource={CopyAgendaRequestModalData.agendasource}
                    //       navigation={this.props.navigation}
                    //       onClose={this.closeCopyAgendaRequestModal}
                    //     />
                    //   ) : null}
                    // </Card>
                  );
                }}
                onEndReached={this.onScrollHandler}
                ListFooterComponent={this._renderFooter}
                onEndReachedThreshold={0.5}
              />
            ) : (
              //    <Card>
              <View
                style={{
                  width: '100%',
                  height: Platform.OS ? hp('58%') : hp('100%'),
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text>There are no scheduled events for this date range</Text>
              </View>
            )}

            {this.state.modalAgendaDetail !== '' &&
            this.state.showModalAgenda ? (
              <AgendaDetailModal
                showModal={this.state.showModalAgenda}
                onClose={() => this.closeAgendaDetailModal()}
                agenda={this.state.modalAgendaDetail}
                navigation={false}
              />
            ) : null}
            {this.state.meetingData !== '' ? (
              <MeetingModal
                showModal={this.state.showMeetingModal}
                onClose={() => this.closeMeetingModal()}
                meeting={this.state.meetingData}
              />
            ) : null}
            {this.state.treatmentData !== '' ? (
              <TreatmentDetailModal
                showModal={this.state.showTreatmentModal}
                onClose={() => this.closeTreatmentModal()}
                treatment={this.state.treatmentData}
              />
            ) : null}
            {AgendaRequestEnabled === 'Y' ? (
              <LinearGradient
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                colors={['#fc00ff', '#00dbde']}
                style={styles.linearGradientAddIcon}
              >
                <TouchableOpacity
                  onPress={() => this.navigateTo()}
                  style={styles.touchableAddIcon}
                >
                  <Image source={Images.plus} style={styles.addIconImg} />
                </TouchableOpacity>
              </LinearGradient>
            ) : null}
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
