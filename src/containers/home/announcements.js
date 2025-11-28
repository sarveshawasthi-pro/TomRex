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
import AnnouncementModal from '../../shared/components/ui/modal/announcement-modal';
import {styles} from '../../assets/global-css/home-index';

export default class Announcements extends Component {
  constructor() {
    super();
    this.state = {
      Id: -1,
      Expired: false,
      CompanyId: '',
      kioskAnnouncements: [],
      getAnnouncementData: '',
      showAnnounceModal: false,
    };
  }
  InitialCall = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({CompanyId: respo_storage.data.CompanyId});
    this.GetKioskAnnouncements();
  };
  async componentDidMount() {
    this.focusListener = this.props.announcementNavigation.addListener(
      'focus',
      async () => {
        this.InitialCall();
      },
    );
  }
  componentWillUnmount() {
    this.focusListener();
  }
  GetKioskAnnouncements = () => {
    const {Id, Expired, CompanyId} = this.state;
    apiService
      .post('GETKIOSKANNOUNCEMENTS', {
        Id: -1,
        Expired: false,
        CompanyId: this.state.CompanyId,
      })
      .then(
        (response) => {
          if (response.status == 200) {
            this.setState({
              kioskAnnouncements: response.data.announcementLists,
            });
          }
        },
        (error) => {
          if (error) {
            this.toggleLoader(false);
          }
        },
      );
  };

  showAnnouncementModal = (kioskAnnouncement) => {
    this.setState({
      showAnnounceModal: true,
      getAnnouncementData: kioskAnnouncement,
    });
  };
  hideAnnouncementModal = () => {
    this.setState({showAnnounceModal: false, getAnnouncementData: ''});
  };
  AnnouncementScreen = () => {
    this.props.announcementNavigation.navigate('Announcements');
  };
  render() {
    const {isLoading, kioskAnnouncements} = this.state;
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
                  <Text style={styles.textCardTitle}>Announcements</Text>
                  <Text style={styles.textCardDescrp}>
                    Recently posted important information
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.TouchablecardArrowIcon}
                  onPress={() => this.AnnouncementScreen()}>
                  <Image
                    source={require('../../assets/images/right-arrow.png')}
                    style={styles.cardArrowIcon}
                  />
                </TouchableOpacity>
              </View>
            </LinearGradient>
            <View style={styles.viewFlatList}>
              {kioskAnnouncements !== null ? (
                <FlatList
                  data={kioskAnnouncements}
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
                            {item.Headline.replace(/&amp;/g, '&')
                              .replace(/&lt;/g, '<')
                              .replace(/&gt;/g, '>')}
                          </Text>
                        </View>
                        <View style={styles.viewInfoIcon}>
                          {this.state.getAnnouncementData !== '' ? (
                            <AnnouncementModal
                              showModal={this.state.showAnnounceModal}
                              onClose={() => this.hideAnnouncementModal()}
                              AnnouncementData={this.state.getAnnouncementData}
                              navigation={this.props.announcementNavigation}
                            />
                          ) : null}
                          <TouchableOpacity
                            onPress={() => this.showAnnouncementModal(item)}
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
                  <Text>No announcements</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
}
