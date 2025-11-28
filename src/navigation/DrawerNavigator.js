import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { useIsFocused, DrawerActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BackgroundGeolocation from 'react-native-background-geolocation';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ifIphoneX } from 'react-native-iphone-x-helper';

// Services
import { AppStorage, key } from '../services/async-storage';
import { apiService } from '../services/api.service';
import moment from 'moment';

// Components
import ApiLoader from '../shared/components/ui/api-loader';
import { moderateScale } from '../shared/components/ConvertPixelPoint';
import { Images } from '../assets/Images';

// Containers
import Home from '../containers/home/index';
import MessageSideBar from '../containers/messages/messagesidebar';
import TabLayout from '../containers/financial/tabLayout';
import CommunityTabLayout from '../containers/financial/community-tab-layout';
import PositiveIncidents from '../containers/positiveincidents/positiveincidents';
import resourcelibrary from '../containers/resource_library/resourcelibrary';
import HelpfulLink from '../containers/helpfullink/helpfullink';
import Reminder from '../containers/reminder/reminder';
import Agenda from '../containers/agenda/agenda_index';
import Announcements from '../containers/announcements/announcements';
import AgendaChecks from '../containers/agendachecks';
import Contracts from '../containers/Contracts/contracts';
import Survey from '../containers/surveys/survey';
import Sanction from '../containers/Sanction/Sanction';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  const isFocused = useIsFocused();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phaseName, setPhaseName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const drawerContent = async () => {
    try {
      const respo_storage = await AppStorage.getToken();
      if (respo_storage?.data) {
        setFirstName(respo_storage.data.FirstName || '');
        setLastName(respo_storage.data.LastName || '');
        setPhaseName(respo_storage.data.PhaseDesc || '');
      }
    } catch (error) {
      console.error('Error loading drawer content:', error);
    }
  };

  useEffect(() => {
    drawerContent();
  }, [isFocused]);

  const onLogout = async () => {
    try {
      const deviceTokenId = await AppStorage.getDeviceToken_id();
      const loginResponse = await AppStorage.getToken();

      if (!loginResponse?.data?.ClientId) {
        Alert.alert('Error', 'Unable to retrieve user information');
        setIsLoading(false);
        return;
      }

      const ClientId = loginResponse.data.ClientId;
      const data = {
        ClientId: ClientId,
        DeviceId: deviceTokenId,
      };

      setIsLoading(true);
      console.log('logout Payload', data);

      const response = await apiService.post('LOGOUT', data);

      if (response.status === 200 && response.data.Success) {
        // Clear all stored data
        await AppStorage.removeData(key.USER_TOKEN);
        await AppStorage.removeData(key.GET_AGENDA_LABEL);
        await AppStorage.removeData(key.TOKEN_APPEND);
        await AppStorage.removeData('USERNAME');
        await AsyncStorage.removeItem('userConsented');

        // Stop background geolocation and record status
        BackgroundGeolocation.stop();

        // Record GPS tracking stop due to logout
        try {
          const timestamp = new Date();
          const formatedDate = moment
            .utc(timestamp)
            .format('YYYY/MM/DD hh:mm:ss A');
          await apiService
            .post('SETLOCATIONPERMISSION', {
              ClientId: ClientId,
              PermissionStatus: 'N',
              TimeStamp: formatedDate,
              Reason: 'User logged out',
            })
            .catch(error => {
              console.error(
                'Error recording GPS tracking stop on logout:',
                error,
              );
            });
        } catch (error) {
          console.error('Error recording GPS tracking stop on logout:', error);
        }

        setIsLoading(false);
        props.navigation.dispatch(DrawerActions.closeDrawer());

        // Navigate to login
        props.navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      } else {
        setIsLoading(false);
        Alert.alert('Error', response.data?.Message || 'Logout failed');
      }
    } catch (error) {
      setIsLoading(false);
      console.error('Logout error:', error);
      Alert.alert(
        'Error',
        'An error occurred during logout. Please try again.',
      );
    }
  };

  return (
    <DrawerContentScrollView {...props}>
      <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
      <View style={styles.logoStyle}>
        <Image
          source={require('../assets/images/logo-tomrex.png')}
          style={styles.logoStyleImage}
        />
        <Text style={styles.userNameText}>
          {firstName} {lastName}
        </Text>
        <Text style={styles.phaseText}>Phase: {phaseName}</Text>
      </View>
      <DrawerItemList {...props} />

      <TouchableOpacity
        onPress={() =>
          Alert.alert(
            'Log out',
            'Do you want to logout?',
            [
              {
                text: 'Cancel',
                onPress: () => {
                  return null;
                },
              },
              {
                text: 'Confirm',
                onPress: () => {
                  onLogout();
                },
              },
            ],
            { cancelable: false },
          )
        }
      >
        <View style={styles.logoutView}>
          <Image
            source={Images?.LOGOUT}
            style={styles.logoutImage}
            tintColor={'#000'}
          />

          <Text style={styles.logoutText}>Logout</Text>
        </View>
      </TouchableOpacity>
      <Text style={styles.supportText}>
        For support, please contact your agency's security staff.
      </Text>
    </DrawerContentScrollView>
  );
}

export default class DrawerNavigator extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      FirstName: '',
      LastName: '',
      PhaseName: '',
      agendaCheckEnabled: '',
      positiveIncidentsEnabled: '',
      FinancialType: '',
      IsTOMREXMessages: false,
    };
  }

  InitialCall = async () => {
    let loginResponse = await AppStorage.getToken();
    console.log('loginResponse', loginResponse?.data?.IsTOMREXMessages);
    if (loginResponse?.data?.IsTOMREXMessages) {
      this.setState({
        IsTOMREXMessages:
          loginResponse?.data?.IsTOMREXMessages === 'Y' ||
          loginResponse?.data?.IsTOMREXMessages === true
            ? true
            : false,
      });
    }
    if (
      loginResponse.data.EnablePositiveIncidents === undefined &&
      loginResponse.data.EnableAgendaChecks === undefined
    ) {
      this.setState({
        agendaCheckEnabled: 'Y',
        positiveIncidentsEnabled: 'Y',
        FinancialType: 'R',
      });
    } else {
      this.setState({
        agendaCheckEnabled: loginResponse.data.EnableAgendaChecks,
        positiveIncidentsEnabled: loginResponse.data.EnablePositiveIncidents,
        FinancialType: loginResponse.data.FinancialsType,
      });
    }
  };
  componentDidMount() {
    this.focusListener = this.props.navigation.addListener('focus', () => {
      console.log('drawer component did mount called');
      this.InitialCall();
    });
  }

  componentWillUnmount() {
    this.focusListener?.remove();
  }

  render() {
    const {
      agendaCheckEnabled,
      positiveIncidentsEnabled,
      FinancialType,
      IsTOMREXMessages,
    } = this.state;
    return (
      <Drawer.Navigator
        drawerContent={props => <CustomDrawerContent {...props} />}
      >
        <Drawer.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            drawerLabel: 'Home',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/home.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="Accounts"
          // component={CommunityTabLayout}
          component={FinancialType === 'R' ? TabLayout : CommunityTabLayout}
          options={{
            headerShown: false,
            drawerLabel: 'Accounts',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/dollar.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="Agendas"
          component={Agenda}
          options={{
            headerShown: false,
            drawerLabel: 'Agendas',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/agendas.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="Announcements"
          component={Announcements}
          options={{
            headerShown: false,
            drawerLabel: 'Announcements',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/Announcements.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />

        <Drawer.Screen
          name="Helpfullink"
          component={HelpfulLink}
          options={{
            headerShown: false,
            drawerLabel: 'Helpful Links',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/link-symbol.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        {!IsTOMREXMessages && (
          <Drawer.Screen
            name="MessageSideBar"
            component={MessageSideBar}
            options={{
              headerShown: false,
              drawerLabel: 'Messages',
              drawerIcon: ({ tintColor }) => (
                <Image
                  source={require('../assets/images/envelope.png')}
                  style={[styles.imageContainer, { tintColor: '#000' }]}
                />
              ),
            }}
          />
        )}
        {positiveIncidentsEnabled === 'Y' ? (
          <Drawer.Screen
            name="PositiveIncidents"
            component={PositiveIncidents}
            options={{
              headerShown: false,
              drawerLabel: 'Positive Incidents',
              drawerIcon: ({ tintColor }) => (
                <Image
                  source={require('../assets/images/thumbs-up-hand-symbol.png')}
                  style={[styles.imageContainer, { tintColor: '#000' }]}
                />
              ),
            }}
          />
        ) : null}

        <Drawer.Screen
          name="Reminders"
          component={Reminder}
          options={{
            headerShown: false,
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/check.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="resourcelibrary"
          component={resourcelibrary}
          options={{
            headerShown: false,
            drawerLabel: 'Resource Library',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/file-sharing.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        {agendaCheckEnabled === 'Y' ? (
          <Drawer.Screen
            name="AgendaCheck"
            component={AgendaChecks}
            options={{
              headerShown: false,
              drawerLabel: 'Agenda Check',
              drawerIcon: ({ tintColor }) => (
                <Image
                  source={require('../assets/images/location.png')}
                  style={[styles.imageContainer, { tintColor: '#000' }]}
                />
              ),
            }}
          />
        ) : null}
        <Drawer.Screen
          name="Contract"
          component={Contracts}
          options={{
            headerShown: false,
            drawerLabel: 'Contract',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/files.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="Sanction"
          component={Sanction}
          options={{
            headerShown: false,
            drawerLabel: 'Sanctions',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/Sanctions.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="Surveys"
          component={Survey}
          options={{
            headerShown: false,
            drawerLabel: 'Surveys ',
            drawerIcon: ({ tintColor }) => (
              <Image
                source={require('../assets/images/clipboard.png')}
                style={[styles.imageContainer, { tintColor: '#000' }]}
              />
            ),
          }}
        />
      </Drawer.Navigator>
    );
  }
}

export const styles = StyleSheet.create({
  imageContainer: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  logoStyle: {
    height: hp('27%'),
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('-1%'),
  },
  logoStyleImage: {
    height: hp('20%'),
    width: wp('30%'),
    resizeMode: 'contain',
  },
  userNameText: {
    color: '#FFFFFF',
    fontSize: hp('2%'),
    marginTop: hp('1%'),
  },
  phaseText: {
    color: '#FFFFFF',
    fontSize: hp('1.5%'),
    marginTop: hp('0.5%'),
  },
  logoutView: {
    flexDirection: 'row',
    margin: '7%',
    height: 40,
    alignItems: 'center',
  },
  logoutImage: {
    paddingLeft: '5%',
    width: moderateScale(20),
    height: moderateScale(20),
    tintColor: '#000',
  },
  logoutText: {
    color: '#696969',
    paddingLeft: '13%',
    fontSize: hp('2%'),
  },
  supportText: {
    fontSize: hp('1.5%'),
    alignSelf: 'center',
    color: 'grey',
    marginVertical: '0.5%',
    ...ifIphoneX(
      {
        paddingBottom: 50,
      },
      {
        paddingBottom: 20,
      },
    ),
  },
});
