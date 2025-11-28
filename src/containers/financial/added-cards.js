import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Text,
  View,
  Dimensions,
  FlatList,
  SafeAreaView,
  BackHandler,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import SearchBar from 'react-native-dynamic-search-bar';
import {createFilter} from 'react-native-search-filter';
import {Linking} from 'react-native';
import Header from '../../shared/components/ui/header';
import ApiLoader from '../../shared/components/ui/api-loader';
import {apiService} from '../../services/api.service';
import {Card} from 'react-native-elements';
import {styles} from '../../assets/global-css//financial';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Platform} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {AppStorage} from '../../services/async-storage';

const KEYS_TO_FILTERS = ['Description', 'Name'];
const colors = [
  '#f66763',
  '#f89267',
  '#5484fd',
  '#46d4ff',
  '#b34efe',
  '#f76fdf',
];
export default class AddedCards extends React.Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      HelpfulLinks: [],
      HelpfulLinksArr: [],
      isLoading: true,
      search: '',
      limit: 5,
      page: 1,
      loadMore: false,
      isRefreshing: false,
      paginationEnabled: true,
      emptyField: '',
    };
  }
  UNSAFE_componentWillMount() {
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackButtonClick,
    );
  }

  componentWillUnmount() {
    this.focusListener();
    this.backHandler?.remove();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }

  filterList = () => {
    if (this.state.HelpfulLinks !== null) {
      this.setState({
        search: '',
        HelpfulLinksArr: this.state.HelpfulLinks,
      });
    }
  };

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };

  searchUpdated(term) {
    this.setState({emptyField: term});
    if (term == '') {
      this.setState({paginationEnabled: true});
    } else {
      this.setState({paginationEnabled: false});
    }
    if (this.state.HelpfulLinks !== null) {
      this.setState({
        HelpfulLinksArr: this.state.HelpfulLinks.filter(
          createFilter(term, KEYS_TO_FILTERS),
        ),
      });
    }
  }

  componentDidMount() {
    this.focusListener = this.props.navigation.addListener('focus', () => {
      (this.state.emptyField = ''), (this.state.paginationEnabled = true);
      this.GetHelpfulLinks();
    });
  }

  GetHelpfulLinks = async () => {
    this.toggleLoader(true);
    this.state.page = 1;
    this.state.HelpfulLinksArr = [];
    const userData = await AppStorage.getToken();
    apiService
      .post('GETCUSTOMERVAULT', {ClientId: userData.data.ClientId})
      .then(
        (response) => {
          if (response.status == 200) {
            this.setState({
              HelpfulLinks: response.data.CustomerVaults,
            });
            if (this.state.HelpfulLinks !== null) {
              this.paginate(
                this.state.HelpfulLinks,
                this.state.page,
                this.state.limit,
              );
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

  onScrollHandler = () => {
    this.paginate(this.state.HelpfulLinks, this.state.page, this.state.limit);
  };

  paginate = (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size,
    );
    if (loadMoreData.length !== 0) {
      this.state.HelpfulLinksArr.push(...loadMoreData);
      this.setState({page: this.state.page + 1, loadMore: false});
    } else {
      this.setState({loadMore: false});
    }
  };

  _renderFooter = () => {
    if (!this.state.loadMore) return null;
    else {
      return (
        <View style={{width: '100%', height: '100%'}}>
          <ActivityIndicator animating size="large" color="#0288d5" />
        </View>
      );
    }
  };

  onRefresh = () => {
    this.setState({isRefreshing: true});
    if (this.state.HelpfulLinksArr?.length !== 0) {
      this.GetHelpfulLinks();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };

  render() {
    const {HelpfulLinks, isLoading, paginationEnabled} = this.state;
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

        <View style={[styles.innerContainer, {paddingBottom: '2%'}]}>
          <View style={styles.accountsView}>
            <Text style={styles.accountsText}>Wallet</Text>
          </View>
          {this.state.HelpfulLinksArr?.length != 0 ? (
            <View style={{alignItems: 'center'}}>
              <FlatList
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                data={this.state.HelpfulLinksArr}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item, index}) => {
                  console.log('index--', index);
                  return (
                    <LinearGradient
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 1}}
                      colors={
                        index % 2 === 0
                          ? ['#bd481a', '#705be1']
                          : ['#f16e3c', '#e3c94b']
                      }
                      style={{
                        borderRadius: 10,
                        marginBottom: hp('5%'),
                        height: hp('25%'),
                        width: wp('90%'),
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <View
                        style={{
                          height: wp('40%'),
                          width: wp('70%'),
                          alignItems: 'center',
                        }}>
                        <View
                          style={{
                            marginTop: hp('5%'),
                            width: wp('70%'),
                          }}>
                          <Text style={{color: '#FFFFFF', fontSize: hp('2.5')}}>
                            XXXXXXXXXXXX{item.cardNumber}
                          </Text>
                        </View>
                        <View style={{width: wp('70%'), marginTop: hp('5%')}}>
                          <Text style={{color: '#FFFFFF', fontSize: hp('2.5')}}>
                            MONTH/YEAR
                          </Text>
                        </View>
                        <View style={{width: wp('70%')}}>
                          <Text style={{color: '#FFFFFF', fontSize: hp('2.5')}}>
                            10/25
                          </Text>
                        </View>
                      </View>
                    </LinearGradient>
                  );
                }}
                onEndReached={paginationEnabled ? this.onScrollHandler : null}
                ListFooterComponent={this._renderFooter}
                onEndReachedThreshold={0.5}
                refreshControl={
                  <RefreshControl
                    refreshing={this.state.isRefreshing}
                    onRefresh={this.onRefresh}
                  />
                }
              />
            </View>
          ) : (
            <View style={styles.emptyDataView}>
              <Text style={styles.listItemText}>
                There are no helpful links to display
              </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}
