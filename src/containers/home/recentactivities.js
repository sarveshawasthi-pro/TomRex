import React, {Component} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {apiService} from '../../services/api.service';
import {AppStorage} from '../../services/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import FormatDateTime from '../../shared/components/functional/date-time-formatter';
import ReminderModal from '../../shared/components/ui/modal/reminder-modal';
import AgendaDetailModal from '../../shared/components/ui/modal/agenda-modal';
import ApiLoader from '../../shared/components/ui/api-loader';
import {styles} from '../../assets/global-css/home-index';
import CommunityTransactionModal from '../../shared/components/ui/modal/community-transaction-modal';
import TransactionModal from '../../shared/components/ui/modal/transaction-modal';
import {ASSESSMENT_ALERT} from '../../utils/CommonVariables/Variables';
export default class RecentActivity extends Component {
  constructor() {
    super();
    this.state = {
      ClientId: '',
      notifications: [],
      modalDetail: {},
      modalName: '',
      showmodal: false,
      FromResidentialFinancial: false,
    };
  }

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };
  InitialCall = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({ClientId: respo_storage.data.ClientId});
    this.getRecentActivity();
  };
  async componentDidMount() {
    this.focusListener = this.props.recentActNavigation.addListener(
      'focus',
      async () => {
        this.InitialCall();
      },
    );
  }
  componentWillUnmount() {
    this.focusListener();
  }
  getRecentActivity = () => {
    var offsetDate = moment().subtract(3, 'days').format('YYYY-MM-DD');
    apiService
      .post('GETNOTIFICATIONS', {
        ClientId: this.state.ClientId,
        IncludeAck: 1,
        Offset: offsetDate,
      })
      .then(
        (response) => {
          if (response.status == 200) {
            this.setState({notifications: response.data.Notifications});
            this.toggleLoader(false);
          }
        },
        (error) => {
          this.toggleLoader(false);
        },
      );
  };

  navigateTo = (notificationObject) => {
    console.log(notificationObject, '<---notificationObject');
    this.toggleLoader(true);
    if (notificationObject.Type === 'Agenda') {
      this.getAgenda(notificationObject);
    } else if (notificationObject.Type === 'Task') {
      this.getReminder(notificationObject.KeyId);
    } else if (notificationObject.Type === 'Financial') {
      this.getTransactionDetail(notificationObject.KeyId);
    } else if (
      notificationObject.Type === 'Residential Financial Transaction'
    ) {
      this.getTransactionDetail(notificationObject.KeyId);
    } else if (notificationObject.Type === 'Community Financials Transaction') {
      this.getCommunityTransactionDetail(notificationObject);
    } else if (notificationObject.Type === 'Resource') {
      this.props.recentActNavigation.navigate('resourcelibrary');
      this.toggleLoader(false);
    } else if (notificationObject.Type === 'Sanctions') {
      // this.props.recentActNavigation.navigate('Sanction');
      // this.toggleLoader(false);
    } else if (notificationObject.Type === 'PositiveIncident') {
      this.props.recentActNavigation.navigate('PositiveIncidents');
      this.toggleLoader(false);
    } else if (notificationObject.Type === 'Client Assessment') {
      console.log('Notification object', notificationObject);
      // alert("An assessment has been assigned to you. Please use the TOMREX web application to complete the assessment. See your case manager if you do not know how to do this.")
      ASSESSMENT_ALERT();
      this.toggleLoader(false);
    } else if (notificationObject.Type === 'Client Survey') {
      this.props.recentActNavigation.navigate('Survey');
      this.toggleLoader(false);
    } else if (notificationObject.Type === 'Meetings') {
      this.toggleLoader(false);
      Alert.alert(
        'New Meeting',
        `You have new meeting ${notificationObject?.NotificationText}  `,
      );
    }
  };

  getCommunityTransactionDetail = async (notificationObject) => {
    let loginResponse = await AppStorage.getToken();
    // console.log("Comunity financial API called",id);

    if (loginResponse.data.FinancialsType === 'R') {
      apiService
        .post('COMMUNITYACCOUNTDETAIL', {
          ClientProgramEnrollmentId: -1,
          ClientId: -1,
          ClientCommunityFinancialsId: notificationObject.KeyId,
        })
        .then(
          (response) => {
            console.log('notification response', response.data);
            if (response.status == 200) {
              this.setState({
                modalDetail: response.data.ClientCommunityFinancialDetails[0],
                showModal: true,
                modalName: 'CommunityFinancial',
                FromResidentialFinancial: false,
              });
              this.toggleLoader(false);
              // let ids = [notificationObject.Id];
              // this.updateNotificationRequest(ids);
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
    } else {
      console.log('community Financial not enabled for this user');
      this.toggleLoader(false);
    }
  };

  getAgenda = (notificationObject) => {
    let data = {
      LeaveId: notificationObject.KeyId,
      AgendaSource: notificationObject.AgendaSource,
    };
    apiService.post('GETCLIENTLEAVEWITHSCHEDULES', data).then(
      (response) => {
        console.log('notificationObject response', response);
        if (response.status == 200) {
          this.setState({
            modalDetail: response.data,
            showModal: true,
            modalName: 'Agenda',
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
                onPress: () => this.props.recentActNavigation.navigate('Login'),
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
  getReminder = (id) => {
    apiService
      .post('GETCLIENTTASKS', {ClientId: this.state.ClientId, Id: id})
      .then(
        (response) => {
          if (response.status == 200) {
            this.setState({
              modalDetail: response.data.ClientTasks[0],
              showModal: true,
              modalName: 'Reminder',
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
                  onPress: () =>
                    this.props.recentActNavigation.navigate('Login'),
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
  getTransactionDetail = (id) => {
    console.log(id, 'you are here');
    apiService
      .post('GETCLIENTRESIDENTFINANCIALACCOUNTDETAILS', {
        Id: id,
        ClientResidentFinancialAccountId: -1,
      })
      .then(
        (response) => {
          console.log(response, '<---response');
          if (response.status == 200) {
            // this.setState({
            //   modalDetail:
            //     response.data.ClientResidentFinancialAccountDetails[0],
            //   showModal: true,
            //   modalName: 'ResidentialFinancial',
            // });
            this.setState({
              modalDetail:
                response.data.ClientResidentFinancialAccountDetails[0],
              showModal: true,
              modalName: 'CommunityFinancial',
              FromResidentialFinancial: true,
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
                  onPress: () =>
                    this.props.recentActNavigation.navigate('Login'),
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
  hideRecentActivityModal = () => {
    this.setState({showModal: false, modalDetail: '', modalName: ''});
  };
  render() {
    const {isLoading} = this.state;
    return (
      <View style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.innerMainContainer}>
          <View style={styles.cardInnerMainView}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              colors={['#705be1', '#52d8c6']}
              style={styles.linearGradient}>
              <View style={styles.cardTitleMainView}>
                <View style={styles.viewCardIcon}>
                  <Image
                    source={require('../../assets/images/bell.png')}
                    style={styles.cardIconStyle}
                  />
                </View>
                <View style={styles.viewRecentActCardTitle}>
                  <Text style={styles.textCardTitle}>Recent Activity</Text>
                  <Text style={styles.textCardDescrp}>
                    Recently added/changed information on your profile.
                  </Text>
                </View>
              </View>
            </LinearGradient>
            <View style={styles.viewFlatList}>
              {this.state.notifications !== null ? (
                <FlatList
                  data={this.state.notifications}
                  contentContainerStyle={{flexGrow: 1}}
                  // horizontal={true}
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled={true}
                  keyExtractor={(item, index) => index.toString()}
                  ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparatFlatList} />
                  )}
                  renderItem={({item, index}) => (
                    console.log('itemitemitem', item),
                    (
                      <View style={styles.innerFlatListView}>
                        <View style={styles.taskRowMainView}>
                          <View style={styles.viewActivityDate}>
                            <Text style={styles.textHeadLine}>
                              <FormatDateTime
                                date={item.ActivityDate}
                                format="MM-DD"
                              />{' '}
                              :{' '}
                              {item?.Type === 'Meetings'
                                ? 'You have a new meeting'
                                : item.NotificationText.replace(/&amp;/g, '&')
                                    .replace(/&lt;/g, '<')
                                    .replace(/&gt;/g, '>')}
                            </Text>
                          </View>
                          <View
                            style={{
                              height: 'auto',
                              width: '20%',
                              marginLeft: '10%',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}>
                            {this.state.modalName === 'Reminder' && (
                              <ReminderModal
                                onClose={() => this.hideRecentActivityModal()}
                                reminder={this.state.modalDetail}
                                showModal={this.state.showModal}
                                navigation={this.props.recentActNavigation}
                              />
                            )}
                            {this.state.modalName === 'Agenda' && (
                              <AgendaDetailModal
                                onClose={() => this.hideRecentActivityModal()}
                                agenda={this.state.modalDetail}
                                showModal={this.state.showModal}
                                navigation={this.props.recentActNavigation}
                              />
                            )}
                            {this.state.modalName === 'CommunityFinancial' && (
                              <CommunityTransactionModal
                                showModal={this.state.showModal}
                                onClose={() => this.hideRecentActivityModal()}
                                transaction={this.state.modalDetail}
                                navigation={this.props.recentActNavigation}
                                FromResidentialFinancial={
                                  this?.state?.FromResidentialFinancial
                                }
                              />
                            )}
                            {this.state.modalName === 'Financial' && (
                              <TransactionModal
                                onClose={this.hideRecentActivityModal()}
                                transaction={this.state.modalDetail}
                                showModal={this.state.showModal}
                                navigation={this.props.recentActNavigation}
                              />
                            )}

                            {item.Type !== 'Transaction' ? (
                              <TouchableOpacity
                                onPress={() => this.navigateTo(item)}
                                style={styles.touchableInfoIcon}>
                                <Image
                                  source={require('../../assets/images/information.png')}
                                  style={styles.infoIcon}
                                />
                              </TouchableOpacity>
                            ) : null}
                          </View>
                        </View>
                      </View>
                    )
                  )}></FlatList>
              ) : (
                <View style={styles.viewNoCardDetails}>
                  <Text>No recent activity</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
}
