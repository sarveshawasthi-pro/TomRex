import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Text,
  View,
  SafeAreaView,
  Platform,
  FlatList,
  Linking,
  ActivityIndicator,
  RefreshControl,
  Image,
  PermissionsAndroid,
  Alert,
  BackHandler,
} from 'react-native';
import SearchBar from 'react-native-dynamic-search-bar';
import {createFilter} from 'react-native-search-filter';
import Header from '../../shared/components/ui/header';
import RNFetchBlob from 'rn-fetch-blob';
import {apiService} from '../../services/api.service';
import {Card, Text as Text2} from 'react-native-elements';
import ApiLoader from '../../shared/components/ui/api-loader';
import {styles} from '../../assets/global-css/financial';
import {AppStorage} from '../../services/async-storage';
import DeviceInfo from 'react-native-device-info';
const KEYS_TO_FILTERS = ['Description', 'Name'];
export default class resource_library extends React.Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      resourceLibraries: [],
      resourceLibrariesArr: [],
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

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };

  componentDidMount() {
    this.focusListener = this.props.navigation.addListener('focus', () => {
      (this.state.emptyField = ''), (this.state.paginationEnabled = true);
      this.GetResourceLibraries();
    });
  }
  UNSAFE_componentWillMount() {
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackButtonClick,
    );
  }

  componentWillUnmount() {
    this.backHandler?.remove();
    this.focusListener();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }
  folderValidCheck = async () => {
    try {
      // add read, write permissions
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      );
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      );

      const folder = await RNFetchBlob.fs.exists(
        RNFetchBlob.fs.dirs.DownloadDir,
      ); //check Download directory check
      if (!folder) {
      }
    } catch (error) {
      console.log(error);
    }
  };
  GetResourceLibraries = () => {
    this.toggleLoader(true);
    this.state.page = 1;
    this.state.resourceLibrariesArr = [];
    apiService.post('GETRESOURCELIBRARIES', {linkId: 0}).then(
      (response) => {
        if (response.status) {
          console.log(response, 'response response');
          this.setState({resourceLibraries: response.data.ResourceLibraries});
          if (this.state.resourceLibraries !== null) {
            this.paginate(
              this.state.resourceLibraries,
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

  filterList = () => {
    if (this.state.resourceLibraries !== null) {
      this.setState({
        search: '',
        resourceLibrariesArr: this.state.resourceLibraries,
      });
    }
  };

  searchUpdated(term) {
    this.setState({emptyField: term});
    if (term == '') {
      this.setState({paginationEnabled: true});
    } else {
      this.setState({paginationEnabled: false});
    }
    if (this.state.resourceLibraries !== null) {
      this.setState({
        resourceLibrariesArr: this.state.resourceLibraries.filter(
          createFilter(term, KEYS_TO_FILTERS),
        ),
      });
    }
  }

  actualDownloadnew = (item) => {
    const {dirs} = RNFetchBlob.fs;
    const dirToSave =
      Platform.OS === 'ios'
        ? dirs.DocumentDir + '/' + item?.invoiceNo
        : dirs.DocumentDir + '/' + item?.invoiceNo;
    const configfb = {
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        mediaScannable: true,
        title: `Inbox.png`,
        path: `${dirs.DownloadDir}/Inbox.png`,
      },
      useDownloadManager: true,
      notification: true,
      mediaScannable: true,
      title: 'Inbox.png',
      path: `${dirToSave}/Inbox.png`,
    };
    const configOptions = Platform.select({
      ios: configfb,
      android: configfb,
    });

    RNFetchBlob.config(configOptions || {});
    apiService
      .post('DOWNLOADRESOURCELIBRARY', {path: item.Id})
      .then((res) => {
        if (Platform.OS === 'ios') {
          RNFetchBlob.fs.writeFile(configfb.path, res.data, 'base64');
          RNFetchBlob.ios.previewDocument(configfb.path);
        }
        if (Platform.OS === 'android') {
          Alert?.alert('Your file is downloaded');
          console.log('file downloaded');
        }
      })
      .catch((e) => {
        console.log('inbox Download==>', e);
      });
  };
  actualDownload = async (item) => {
    apiService.post('DOWNLOADRESOURCELIBRARY', {path: item.Id}).then(
      async (response) => {
        console.log('response in actualdownload', response);
        if (response.status == 200) {
          if (response.data.path != null) {
            let urlDetail = await AppStorage.getApi_Url();
            console.log('urlDetail', urlDetail);
            var link = urlDetail.apiUrl + response.data.path;
            console.log('link', link);
            Linking.openURL(link);
          }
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

  downloadFile = async (item) => {
    let apiLevel = DeviceInfo.getSystemVersion();
    console.log('itemitem', item, apiLevel);
    if (Platform.OS === 'ios') {
      this.actualDownload(item);
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission Required',
            message:
              'Application needs access to your storage to download File',
          },
        );
        if (apiLevel >= 13) {
          this.actualDownload(item);
        } else if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          this.actualDownload(item);
        } else {
          Alert.alert('Error', 'Storage Permission Not Granted');
        }
      } catch (err) {
        console.log('error' + err);
      }
    }
  };

  onScrollHandler = () => {
    this.paginate(
      this.state.resourceLibraries,
      this.state.page,
      this.state.limit,
    );
  };

  paginate = (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size,
    );
    if (loadMoreData.length !== 0) {
      this.state.resourceLibrariesArr.push(...loadMoreData);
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
    if (this.state.resourceLibrariesArr?.length !== 0) {
      this.GetResourceLibraries();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };
  render() {
    const {isLoading, paginationEnabled} = this.state;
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
        <View elevation={1} style={styles.innerMainView}>
          <View style={styles.accountsView}>
            <Text2 h4 h4Style={styles.accountsText}>
              {' '}
              Resource Library
            </Text2>
          </View>
          <View style={styles.viewSerachBar}>
            <SearchBar
              style={styles.serachBarStyle}
              fontColor="lightgray"
              fontSize={hp('2%')}
              iconColor="#c6c6c6"
              shadowColor="#282828"
              cancelIconColor="#c6c6c6"
              placeholder="Search "
              searchIconImageStyle={{height: hp('2%')}}
              onChangeText={(text) => this.searchUpdated(text)}
              onClearPress={() => this.filterList()}
              value={
                this.state.emptyField !== '' ? this.state.emptyField : null
              }
            />
          </View>
        </View>
        <View style={styles.innerContainer}>
          {this.state.resourceLibrariesArr?.length != 0 ? (
            <View>
              <FlatList
                data={this.state.resourceLibrariesArr}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item}) =>
                  item.Type == 'file' ? (
                    <View style={styles.listItemContainer}>
                      <Card>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            margin: '2%',
                            alignItems: 'center',
                          }}>
                          <Text
                            style={{
                              color: '#78B8FC',
                              width: '100%',
                              fontWeight: 'bold',
                            }}
                            onPress={() => this.downloadFile(item)}>
                            {' '}
                            {item.Name}{' '}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            margin: '2%',
                            alignItems: 'center',
                          }}>
                          <Text style={{color: '#000', width: '100%'}}>
                            {' '}
                            {item.Description}{' '}
                          </Text>
                        </View>
                      </Card>
                    </View>
                  ) : (
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        width: '100%',
                        marginTop: '3%',
                      }}>
                      <Image
                        style={{
                          height: hp('4%'),
                          width: wp('5%'),
                          resizeMode: 'contain',
                          marginLeft: '4%',
                        }}
                        source={require('../../assets/images/open-folder.png')}
                      />
                      <Text2 h4 h4Style={{paddingLeft: 15, fontWeight: 'bold'}}>
                        {item.Name}
                      </Text2>
                    </View>
                  )
                }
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
                There are no resources to display
              </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}
