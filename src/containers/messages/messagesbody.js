import React, { Component } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
// import UserAvatar from 'react-native-user-avatar';
import Header from '../../shared/components/ui/header';
import { styles } from '../../assets/global-css/message';
import { apiService } from '../../services/api.service';
import { AppStorage } from '../../services/async-storage';
import moment from 'moment';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ApiLoader from '../../shared/components/ui/api-loader';

export default class Messagesbody extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      Message: '',
      count: 1,
      active: false,
      KioskMessagingGroupId: '',
      GroupName: '',
      ClientId: '',
      kioskMessagesList: [],
      ActiveGroupDetail: '',
      isLoading: false,
    };
  }

  // UNSAFE_componentWillMount() {
  //     BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
  // }

  componentWillUnmount() {
    this.focusListener();
    this.focusBackHandler?.remove();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }

  toggleLoader = loading => {
    this.setState({ isLoading: loading });
  };

  InitialCall = async () => {
    let GroupNameData = this.props.route.params.GroupNameData;
    this.setState({
      KioskMessagingGroupId: GroupNameData.KioskMessagingGroupId,
      ActiveGroupDetail: GroupNameData.Active,
    });
    this.state.GroupName = GroupNameData.FriendlyName;
    let respo_storage = await AppStorage.getToken();
    this.setState({ ClientId: respo_storage.data.ClientId });
    this.getKiosMessages();
  };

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
        this.InitialCall();
      },
    );
  };

  getKiosMessages = () => {
    this.toggleLoader(true);
    const { KioskMessagingGroupId, ClientId } = this.state;
    apiService
      .post('GETKIOSKMESSAGES', {
        KioskMessagingGroupId: KioskMessagingGroupId,
        ClientId: ClientId,
        OffSetStartDateTime: '',
        OffSetEndDateTime: '',
      })
      .then(
        response => {
          if (response.status == 200) {
            this.setState({
              kioskMessagesList: response.data.kioskMessagesList,
            });
            this.toggleLoader(false);
          }
        },
        error => {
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
  sentMessageHandler = getMessage => {
    const {
      KioskMessagingGroupId,
      ClientId,
      Message,
      kioskMessagesList,
      count,
    } = this.state;
    this.setState({ count: count + 1, Message: '' });
    if (getMessage !== '') {
      apiService
        .post('INSERTKIOSKMESSAGINGCLIENT', {
          KioskMessagingGroupId: KioskMessagingGroupId,
          ClientId: ClientId,
          Message: Message,
          CreatedDate: moment().format('YYYY-MM-DD HH:mm:ss'),
        })
        .then(
          response => {
            if (response.status == 200) {
              if (kioskMessagesList == null) {
                this.setState({
                  kioskMessagesList: [
                    { Message: response.data.kioskMessagesList[0].Message },
                  ],
                });
              } else {
                kioskMessagesList.push({
                  Message: response.data.kioskMessagesList[0].Message,
                });
              }
              this.setState({ kioskMessagesList: kioskMessagesList });
              this.getKiosMessages();
            }
          },
          error => {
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
    }
  };
  render() {
    let GroupNameData = this.props.route.params.GroupNameData;
    this.state.GroupName = GroupNameData.FriendlyName;
    const {
      Message,
      kioskMessagesList,
      GroupName,
      ActiveGroupDetail,
      isLoading,
    } = this.state;
    return (
      <SafeAreaView style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.headerContainer}>
          <Header
            drawerIcon={true}
            messageIcon={true}
            bellIcon={true}
            navigation={this.props.navigation}
          />
        </View>
        <View style={styles.mainViewFriendName}>
          <View style={styles.viewAvatar}>
            {/* <UserAvatar
              size={hp('7.6%')}
              name={GroupName}
              bgColor="#BDBDBD"
              style={styles.avatar}
            /> */}
            <View style={styles.viewFriendName}>
              <Text style={styles.textFriendName}>{GroupName}</Text>
            </View>
          </View>
        </View>
        <KeyboardAvoidingView
          behavior={'padding'}
          keyboardVerticalOffset={Platform.select({
            ios: () => hp('5%'),
            android: () => hp('-50%'),
          })()}
          style={styles.noMessageContainer}
        >
          {kioskMessagesList !== null ? (
            <FlatList
              data={kioskMessagesList}
              keyExtractor={(item, index) => index.toString()}
              style={{ flex: 1 }}
              renderItem={({ item, index }) => {
                return (
                  <View style={styles.scrollView}>
                    <View style={styles.mainViewMessage}>
                      {item.Position == 'Left' ? (
                        <View>
                          <View style={styles.viewReceiverMessage}>
                            <Text style={styles.textReceiverMessage}>
                              {item.Message}
                            </Text>
                          </View>
                          <View style={styles.viewMessageDateTime}>
                            <Text style={styles.textMessageDate}>
                              {moment(item.CreatedDate).format('MM/DD/YYYY')}
                            </Text>
                            <Text style={styles.textMessageTime}>
                              {moment(item.CreatedDate).format('hh:mm a')}
                              {item.SenderName ? (
                                <Text>{' (' + item.SenderName + ')'}</Text>
                              ) : null}
                            </Text>
                          </View>
                        </View>
                      ) : (
                        <View>
                          <View style={styles.viewSenderMessage}>
                            <Text style={styles.textSenderMessage}>
                              {item.Message}
                            </Text>
                          </View>
                          <View style={styles.viewSenderMessageDateTime}>
                            <Text style={styles.textSenderMessageDate}>
                              {moment(item.CreatedDate).format('MM/DD/YYYY')}
                            </Text>
                            <Text style={styles.textSenderMessageTime}>
                              {moment(item.CreatedDate).format('hh:mm a')}
                              {item.SenderName ? (
                                <Text>{' (' + item.SenderName + ')'}</Text>
                              ) : null}
                            </Text>
                          </View>
                        </View>
                      )}
                    </View>
                  </View>
                );
              }}
              ref={ref => (this.flatList = ref)}
              onContentSizeChange={() =>
                this.flatList.scrollToEnd({ animated: true })
              }
              onLayout={() => this.flatList.scrollToEnd({ animated: true })}
            ></FlatList>
          ) : (
            <View style={styles.viewMessageIcon}>
              <Image
                source={require('../../assets/images/message-icon.png')}
                style={styles.messageIcon}
              />
              <Text style={styles.noMessage}>
                You currently have no messages.
              </Text>
            </View>
          )}
          {ActiveGroupDetail == 'Y' ? (
            <View style={styles.viewActiveStatus}>
              <TextInput
                placeholder={'Type a message..'}
                value={Message !== '' ? Message : null}
                multiline
                keyboardType={Platform.OS === 'ios' ? 'ascii-capable' : null}
                onChangeText={text => this.setState({ Message: text })}
                style={styles.textActiveMessage}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.touchableSendMessage}
                onPress={() => this.sentMessageHandler(Message)}
              >
                <Image
                  source={require('../../assets/images/send.png')}
                  style={styles.sendMessageIcon}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.viewActiveStatus}>
              <View style={styles.viewInActive}>
                <Text style={styles.textInActive}>
                  Group is inactive messaging not allowed.
                </Text>
              </View>
              <View style={styles.touchableSendMessage}>
                <Image
                  source={require('../../assets/images/send.png')}
                  style={styles.sendMessageIcon}
                />
              </View>
            </View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
}
