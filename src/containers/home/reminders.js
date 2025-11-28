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
import {AppStorage} from '../../services/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import FormatDateTime from '../../shared/components/functional/date-time-formatter';
import ReminderModal from '../../shared/components/ui/modal/reminder-modal';
import {styles} from '../../assets/global-css/home-index';
import ApiLoader from '../../shared/components/ui/api-loader';
export default class Reminders extends Component {
  constructor() {
    super();
    this.state = {
      ClientId: '',
      clienttasks: [],
      getReminderData: '',
      showReminderModal: false,
    };
  }

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };
  InitialCall = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({ClientId: respo_storage.data.ClientId});
    this.getReminders();
  };
  async componentDidMount() {
    this.focusListener = this.props.reminderNavigation.addListener(
      'focus',
      async () => {
        this.InitialCall();
      },
    );
  }
  componentWillUnmount() {
    this.focusListener();
  }
  getReminders = () => {
    var dueDate = moment().add(7, 'days').format('YYYY-MM-DD');
    apiService
      .post('GETCLIENTTASKS', {
        ClientId: this.state.ClientId,
        Id: '-1',
        Completed: 'N',
        DueDate: dueDate,
      })
      .then(
        (response) => {
          if (response.status == 200) {
            this.setState({clienttasks: response.data.ClientTasks});
            this.toggleLoader(false);
          }
        },
        (error) => {
          if (error) {
            this.toggleLoader(false);
          }
        },
      );
  };

  showReminderModal = (reminder) => {
    this.setState({showReminderModal: true, getReminderData: reminder});
  };

  hideReminderModal = () => {
    this.setState({showReminderModal: false, getReminderData: ''});
  };

  reminderScreen = () => {
    this.props.reminderNavigation.navigate('Reminders');
  };

  render() {
    const {isLoading, clienttasks, getReminderData, showReminderModal} =
      this.state;
    return (
      <View style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.innerMainContainer}>
          <View style={styles.cardInnerMainView}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              colors={['#52cc80', '#11998e']}
              style={styles.linearGradient}>
              <View style={styles.cardTitleMainView}>
                <View style={styles.viewCardIcon}>
                  <Image
                    source={require('../../assets/images/reminder.png')}
                    style={styles.cardIconStyle}
                  />
                </View>
                <View style={styles.viewCardTitle}>
                  <Text style={styles.textCardTitle}>Reminders</Text>
                  <Text style={styles.textCardDescrp}>
                    Approved about things you need to do
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.TouchablecardArrowIcon}
                  onPress={() => this.reminderScreen()}>
                  <Image
                    source={require('../../assets/images/right-arrow.png')}
                    style={styles.cardArrowIcon}
                  />
                </TouchableOpacity>
              </View>
            </LinearGradient>
            <View style={styles.viewFlatList}>
              {clienttasks !== null ? (
                <FlatList
                  data={clienttasks}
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
                          <Text style={styles.textHeadLine}>
                            <FormatDateTime
                              date={item.DueDate}
                              format="MM/DD"
                            />{' '}
                            :{' '}
                            {item.TaskDescription.replace(/&amp;/g, '&')
                              .replace(/&lt;/g, '<')
                              .replace(/&gt;/g, '>')}
                          </Text>
                        </View>
                        <View style={styles.viewInfoIcon}>
                          {getReminderData !== '' ? (
                            <ReminderModal
                              showModal={showReminderModal}
                              onClose={() => this.hideReminderModal()}
                              reminder={getReminderData}
                              navigation={this.props.reminderNavigation}
                            />
                          ) : null}
                          <TouchableOpacity
                            onPress={() => this.showReminderModal(item)}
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
                  <Text>No pending reminders</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
}
