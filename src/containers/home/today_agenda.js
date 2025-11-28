import React, {Component} from 'react';
import {
  Alert,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {apiService} from '../../services/api.service';

import LinearGradient from 'react-native-linear-gradient';
import TreatmentDetailModal from '../../shared/components/ui/modal/treatmentgroupdetail-modal';
import MeetingModal from '../../shared/components/ui/modal/meeting-modal';
import FormatDateTime from '../../shared/components/functional/date-time-formatter';
import AgendaDetailModal from '../../shared/components/ui/modal/agenda-modal';
import ApiLoader from '../../shared/components/ui/api-loader';
import {styles} from '../../assets/global-css/home-index';
import {AppStorage, key} from '../../services/async-storage';

export default class TodayAgenda extends Component {
  constructor() {
    super();
    this.state = {
      ClientId: '',
      treatmentData: '',
      meetingData: '',
      clientLeaveWithSchedules: '',
      showTreatmentModal: false,
      showMeetingModal: false,
      showAgendaModal: false,
      destinationAddress:[],
      isLoading:false
    };
  }

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };
  InitialCall = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({ClientId: respo_storage.data.ClientId});
    this.getTodaysAgendas();
  };
  async componentDidMount() {
    this.focusListener = this.props.agendNavigation.addListener(
      'focus',
      async () => {
        this.InitialCall();
      },
    );
  }

  componentWillUnmount() {
    this.focusListener();
  }

 
  //--fetch-Today's Agenda
  getTodaysAgendas = () => {
    // this.toggleLoader(true);
    apiService.post('GETTODAYAGENDAS', {ClientId: this.state.ClientId}).then(
      (response) => {
        if (response.status == 200) {
          this.toggleLoader(false);
          this.setState({todaysAgendas: response.data.TodaysAgendas});
          
        }
      },
      (error) => {
        if (error) {
          this.toggleLoader(false);
        }
      },
    );
  };
  // Agenda-type
  showAgendaModal = (TodaysAgenda) => {
    this.toggleLoader(true);
    if (TodaysAgenda) {
      if (TodaysAgenda.AgendaType == 'TreatmentGroup') {
        apiService.post('GETTREATMENTGROUPDETAIL', {Id: TodaysAgenda.Id}).then(
          (response) => {
            if (response.status == 200) {
              this.setState({
                showTreatmentModal: true,
                treatmentData: response.data.treatmentGroupDetail,
              });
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
                    onPress: () => this.props.agendNavigation.navigate('Login'),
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
      } else if (TodaysAgenda.AgendaType === 'Meetings') {
        apiService.post('GETCLIENTMEETINGDETAIL', {Id: TodaysAgenda.Id}).then(
          (response) => {
            if (response.status == 200) {
              this.setState({
                showMeetingModal: true,
                meetingData: response.data.clientMeetingDetail,
              });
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
                    onPress: () => this.props.agendNavigation.navigate('Login'),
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
        let data = {
          LeaveId: TodaysAgenda.Id,
          AgendaSource: TodaysAgenda.AgendaSource,
        };
        apiService.post('GETCLIENTLEAVEWITHSCHEDULES', data).then(
          (response) => {
            if (response.status == 200) {
              this.setState({
                 showAgendaModal: true,
                clientLeaveWithSchedules: response.data,
              });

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
                    onPress: () => this.props.agendNavigation.navigate('Login'),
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
    }
  };

  hideAgendaModal = () => {
    this.setState({
      showAgendaModal: false,
      showMeetingModal: false,
      showTreatmentModal: false,
      treatmentData: '',
      meetingData: '',
      clientLeaveWithSchedules: '',
    });
  };

  todayAgendaScreen = () => {
    this.props.agendNavigation.navigate('Agendas');
  };

  render() {
    const {isLoading} = this.state;
    console.log("Today's Agenda",this.state.todaysAgendas)
    return (
      <View style={styles.mainContainer}>
        {/* <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} /> */}
        <View style={styles.innerMainContainer}>
          <View style={styles.cardInnerMainView}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              colors={['#fc00ff', '#00dbde']}
              style={styles.linearGradient}>
              <View style={styles.cardTitleMainView}>
                <View style={styles.viewCardIcon}>
                  <Image
                    source={require('../../assets/images/agenda.png')}
                    style={styles.cardIconStyle}
                  />
                </View>
                <View style={styles.viewCardTitle}>
                  <Text style={styles.textCardTitle}>Today's Agenda</Text>
                  <Text style={styles.textCardDescrp}>
                    Approved agendas for today
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.TouchablecardArrowIcon}
                  onPress={() => this.todayAgendaScreen()}>
                  <Image
                    source={require('../../assets/images/right-arrow.png')}
                    style={styles.cardArrowIcon}
                  />
                </TouchableOpacity>
              </View>
            </LinearGradient>
            <View style={styles.viewFlatList}>
              {this.state.todaysAgendas !== null ? (
                <FlatList
                  data={this.state.todaysAgendas}
                  contentContainerStyle={{flexGrow: 1}}
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled={true}
                  // horizontal={true}
                  keyExtractor={(item, index) => index.toString()}
                  ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparatFlatList} />
                  )}
                  renderItem={({item, index}) => (
                    <View style={styles.innerFlatListView}>
                      <View style={styles.taskRowMainView}>
                        <View style={styles.viewHeadline}>
                          <Text
                            style={[
                              item.AgendaType !== 'Agenda' ||
                              item.RequestStatus === 'Approved'
                                ? styles.textHeadLine
                                : styles.textHeadLineAgendaApprved,
                            ]}>
                            {
                              <FormatDateTime
                                date={item.ScheduledDeparture}
                                format={'hh:mm A'}
                              />
                            }{' '}
                            -{' '}
                            {
                              <FormatDateTime
                                date={item.ScheduledReturn}
                                format={'hh:mm A'}
                              />
                            }
                            :{' '}
                            {item.Destinations && item.Destinations.replace(/&amp;/g, '&')
                              .replace(/&lt;/g, '<')
                              .replace(/&gt;/g, '>')}
                          </Text>
                        </View>
                        <View style={styles.viewInfoIcon}>
                          {this.state.clientLeaveWithSchedules !== '' ? (
                            <AgendaDetailModal
                              showModal={this.state.showAgendaModal}
                              onClose={() => this.hideAgendaModal()}
                              agenda={this.state.clientLeaveWithSchedules}
                              navigation={this.props.agendNavigation}
                              destinationAddress={this.state.destinationAddress}
                            />
                          ) : null}
                          {this.state.treatmentData !== '' ? (
                            <TreatmentDetailModal
                              showModal={this.state.showTreatmentModal}
                              onClose={() => this.hideAgendaModal()}
                              treatment={this.state.treatmentData}
                              navigation={this.props.agendNavigation}
                            />
                          ) : null}
                          {this.state.meetingData !== '' ? (
                            <MeetingModal
                              showModal={this.state.showMeetingModal}
                              onClose={() => this.hideAgendaModal()}
                              meeting={this.state.meetingData}
                              navigation={this.props.agendNavigation}
                            />
                          ) : null}
                          <TouchableOpacity
                            onPress={() => this.showAgendaModal(item)}
                            style={styles.touchableInfoIcon}>
                            <Image
                              source={require('../../assets/images/information.png')}
                              style={styles.infoIcon}
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  )}></FlatList>
              ) : (
                <View style={styles.viewNoCardDetails}>
                  <Text>Nothing scheduled today</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
}
