import React, { Component } from 'react';
import {
  Alert,
  View,
  Text,
  Image,
  FlatList,
  TouchableHighlight,
  BackHandler,
  SafeAreaView,
} from 'react-native';
// import UserAvatar from 'react-native-user-avatar';
import { styles } from '../../assets/global-css/message';
import { AppStorage } from '../../services/async-storage';
import { apiService } from '../../services/api.service';
import ApiLoader from '../../shared/components/ui/api-loader';
import Header from '../../shared/components/ui/header';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default class MessageSideBar extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      KioskMessagingGroupId: -1,
      ClientId: '',
      CompanyId: '',
      kioskMessagingGroupsList: [],
      updateVar: true,
      isLoading: false,
    };
  }

  toggleLoader = loading => {
    this.setState({ isLoading: loading });
  };

  componentWillUnmount() {
    this.focusBackHandler?.remove();
    this.focusListener();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }
  InitialCall = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({
      ClientId: respo_storage.data.ClientId,
      CompanyId: respo_storage.data.CompanyId,
    });
    this.getKioskMessagingGroups();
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

  getKioskMessagingGroups = () => {
    this.toggleLoader(true);
    apiService
      .post('GETKIOSKMESSAGINGGROUPS', {
        KioskMessagingGroupId: this.state.KioskMessagingGroupId,
        ClientId: this.state.ClientId,
        CompanyId: this.state.CompanyId,
      })
      .then(
        response => {
          if (response.status == 200) {
            this.setState({
              kioskMessagingGroupsList: response.data.kioskMessagingGroupsList,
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
  componentDidUpdate = () => {
    if (this.state.updateVar == true) {
      this.getKioskMessagingGroups();
      this.setState({ updateVar: false });
    }
  };
  SelectedName = getGroupNameData => {
    this.props.navigation.navigate('Messagesbody', {
      GroupNameData: getGroupNameData,
    });
  };
  render() {
    const { kioskMessagingGroupsList, isLoading } = this.state;
    return (
      <SafeAreaView style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.headerContainer}>
          <Header
            drawerIcon={true}
            messageIcon={false}
            bellIcon={true}
            navigation={this.props.navigation}
          />
        </View>
        <View style={styles.messageHeading}>
          <Text style={styles.textMessageHeading}>MESSAGES</Text>
          <Image
            source={require('../../assets/images/message-icon.png')}
            style={styles.messageHeadIcon}
          />
        </View>
        <FlatList
          data={kioskMessagingGroupsList}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => {
            return (
              <View>
                <TouchableHighlight
                  activeOpacity={0.8}
                  underlayColor="#F5F5F5"
                  onPress={() => this.SelectedName(item)}
                >
                  <View style={styles.viewUserProfile}>
                    {/*   {item.NewMessageRecevied == true ? (
                      <UserAvatar
                        size={46}
                        name={item.FriendlyName}
                        bgColor="#2196F3"
                        style={styles.profileAvatar}
                      />
                    ) : (
                      <UserAvatar
                        size={hp('6.7%')}
                        name={item.FriendlyName}
                        src={item.Image}
                        bgColor="#BDBDBD"
                        style={styles.profileAvatar}
                      />
                    )} */}

                    <View style={styles.viewGroupName}>
                      <Text
                        style={[
                          styles.textGroupName,
                          item.NewMessageRecevied == true
                            ? styles.textActiveGroupName
                            : styles.textInActiveGroupName,
                        ]}
                      >
                        {item.FriendlyName}
                      </Text>
                    </View>
                  </View>
                </TouchableHighlight>
              </View>
            );
          }}
        ></FlatList>
        {/* <Footer/> */}
      </SafeAreaView>
    );
  }
}
