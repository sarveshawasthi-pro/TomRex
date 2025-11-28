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
import PositiveIncidentModal from '../../shared/components/ui/modal/positiveincident-modal';
import {styles} from '../../assets/global-css/home-index';
import FormatDateTime from '../../shared/components/functional/date-time-formatter';

export default class PositiveIncident extends Component {
  constructor() {
    super();
    this.state = {
      Id: -1,
      ClientId: '',
      Days: 7,
      kioskPositiveIncidents: [],
      PositiveIncident: '',
      showPiModal: false,
    };
  }
  InitialCall = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({ClientId: respo_storage.data.ClientId});
    this.GetPositiveIncidents();
  };
  async componentDidMount() {
    this.focusListener = this.props.positiveInciNavigation.addListener(
      'focus',
      async () => {
        this.InitialCall();
      },
    );
  }
  componentWillUnmount() {
    this.focusListener();
  }
  GetPositiveIncidents = () => {
    const {Id, ClientId, Days} = this.state;
    apiService
      .post('GETPOSITIVEINCIDENTS', {Id: Id, ClientId: ClientId, Days: Days})
      .then(
        (response) => {
          if (response.status == 200) {
            this.setState({
              kioskPositiveIncidents: response.data.positiveIncidentsList,
            });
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
                    this.props.positiveInciNavigation.navigate('Login'),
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

  showPositiveIncidentModal = (kioskPositiveIncidents) => {
    this.setState({
      showPiModal: true,
      PositiveIncident: kioskPositiveIncidents,
    });
  };

  hidePositiveIncidentModal = () => {
    this.setState({showPiModal: false, PositiveIncident: ''});
  };

  positiveIncidentScreen = () => {
    this.props.positiveInciNavigation.navigate('PositiveIncidents');
  };

  render() {
    const {isLoading} = this.state;
    return (
      <View style={styles.mainContainer}>
        <View style={styles.innerMainContainer}>
          <View style={styles.cardInnerMainView}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              colors={['#bd481a', '#705be1']}
              style={styles.linearGradient}>
              <View style={styles.cardTitleMainView}>
                <View style={styles.viewCardIcon}>
                  <Image
                    source={require('../../assets/images/announcement.png')}
                    style={styles.cardIconStyle}
                  />
                </View>
                <View style={styles.viewCardTitle}>
                  <Text style={styles.textCardTitle}>Positive Incidents</Text>
                  <Text style={styles.textCardDescrp}>
                    Recently awarded PIR's
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.TouchablecardArrowIcon}
                  onPress={() => this.positiveIncidentScreen()}>
                  <Image
                    source={require('../../assets/images/right-arrow.png')}
                    style={styles.cardArrowIcon}
                  />
                </TouchableOpacity>
              </View>
            </LinearGradient>
            <View style={styles.viewFlatList}>
              {this.state.kioskPositiveIncidents !== null ? (
                <FlatList
                  data={this.state.kioskPositiveIncidents}
                  contentContainerStyle={{flexGrow: 1}}
                  showsVerticalScrollIndicator={false}
                  // horizontal={true}
                  nestedScrollEnabled={true}
                  keyExtractor={(item, index) => index.toString()}
                  ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparatFlatList} />
                  )}
                  renderItem={({item, index}) => (
                    <View style={styles.innerFlatListView}>
                      <View style={styles.taskRowMainView}>
                        <View style={styles.viewHeadline}>
                          <Text style={styles.textHeadLine}>
                            {item.IncidentType.replace(/&amp;/g, '&')
                              .replace(/&lt;/g, '<')
                              .replace(/&gt;/g, '>')}{' '}
                            (
                            {
                              <FormatDateTime
                                date={item.IncidentDateTime}
                                format="MM/DD/YYYY"
                              />
                            }
                            )
                          </Text>
                        </View>
                        <View style={styles.viewInfoIcon}>
                          {this.state.PositiveIncident !== '' ? (
                            <PositiveIncidentModal
                              showModal={this.state.showPiModal}
                              onClose={() => this.hidePositiveIncidentModal()}
                              PositiveIncident={this.state.PositiveIncident}
                              navigation={this.props.positiveInciNavigation}
                            />
                          ) : null}
                          <TouchableOpacity
                            onPress={() => this.showPositiveIncidentModal(item)}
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
                  <Text>No positive incidents in the past 7 days</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
}
