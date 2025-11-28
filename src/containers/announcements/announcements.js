import React, { Component } from 'react';
import { View, Text, FlatList, SafeAreaView, Alert, BackHandler, ActivityIndicator, RefreshControl } from 'react-native';
import { apiService } from '../../services/api.service';
import { AppStorage } from '../../services/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import Header from "../../shared/components/ui/header";
import Footer from "../../shared/components/ui/footer";
import HTML from "react-native-render-html";
import ApiLoader from '../../shared/components/ui/api-loader';
import { styles } from '../../assets/global-css/positiveincidents';
import FormatDateTime from '../../shared/components/functional/date-time-formatter'

export default class Announcements extends Component {
    constructor() {
        super();
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = {
            Id: -1,
            CompanyId: '',
            kioskAnnouncements: [],
            isLoading: false,
            limit: 8,
            page: 1,
            AnnouncementArr: [],
            loadMore: false,
            isRefreshing: false
        }
    }

    toggleLoader = (loading) => {
        this.setState({ isLoading: loading })
    }

    InitialCall = async () => {
        let respo_storage = await AppStorage.getToken();
        this.setState({ CompanyId: respo_storage.data.CompanyId })
        this.GetKioskAnnouncements();
    }
    async componentDidMount() {
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.InitialCall();
        })
    }

    UNSAFE_componentWillMount() {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
    }

    componentWillUnmount() {
        this.focusListener();
        this.backHandler?.remove();
    }

    handleBackButtonClick() {
        this.props.navigation.goBack(null);
        return true;
    }


    GetKioskAnnouncements = () => {
        this.toggleLoader(true);
        this.state.page = 1
        this.state.AnnouncementArr = []
        const { CompanyId } = this.state;
        apiService.post("GETKIOSKANNOUNCEMENTS", { Id: -1, Expired: true, CompanyId: CompanyId, })
            .then(
                (response) => {
                    if (response.status == 200) {
                        this.setState({ kioskAnnouncements: response.data.announcementLists })
                        if (this.state.kioskAnnouncements !== null) {
                            this.paginate(this.state.kioskAnnouncements, this.state.page, this.state.limit);
                        }
                        this.toggleLoader(false);
                    }
                },
                (error) => {
                    this.toggleLoader(false);
                    if (error) {
                        if (error == "Unauthorized access") {
                            Alert.alert('Warning!', 'Session expired. Please login again', [{
                                text: 'OK', onPress: () => this.props.navigation.navigate("Login")
                            }]);
                        }
                        else {
                            Alert.alert('Warning!', error, [{
                                text: 'OK'
                            }]);
                        }
                    }
                }
            );
    };

    onScrollHandler = () => {
        this.paginate(this.state.kioskAnnouncements, this.state.page, this.state.limit);
    }

    paginate = (array, page_size, page_number) => {

        let loadMoreData = []
        loadMoreData = array.slice((page_size - 1) * page_number, page_number * page_size)
        if (loadMoreData.length !== 0) {
            this.state.AnnouncementArr.push(...loadMoreData)
            this.setState({ page: this.state.page + 1, loadMore: false })
        } else {
            this.setState({ loadMore: false })
        }
    }

    _renderFooter = () => {

        if (!this.state.loadMore) return null;
        else {
            return (
                <View style={{ width: '100%', height: '100%' }}>
                    <ActivityIndicator animating size="large" color="#0288d5" />
                </View>
            );
        }
    };

    onRefresh = () => {
        this.setState({ isRefreshing: true });
        if (this.state.AnnouncementArr?.length !== 0) {
            this.componentDidMount();
            this.setState({ isRefreshing: false });
        }else{
            this.setState({ isRefreshing: false });
        }
    }

    render() {
        const { isLoading, AnnouncementArr } = this.state;
        return (
            <SafeAreaView style={styles.mainContainer}>
                <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
                <View style={styles.headerContainer}>
                    <Header drawerIcon={true} messageIcon={true} bellIcon={true} navigation={this.props.navigation} />
                </View>
                <View style={styles.viewPositiveInci}>
                    <Text style={styles.textPositiveInci}>
                        Announcements
                    </Text>
                </View>
                <View style={styles.flatListContainer}>
                    <FlatList data={AnnouncementArr}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.contContainerFList}
                        keyExtractor={(item, index) => index.toString()}
                        contentContainerStyle={{ flexGrow: 1 }}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={styles.flatListInnerView}>
                                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} colors={['#bd481a', '#705be1']} style={styles.linearGradient}>
                                        <View style={styles.mainViewIncident}>
                                            <View style={styles.viewIncidentDateTime}>
                                                <Text style={styles.textDateTime}>
                                                    {item.Headline}
                                                </Text>
                                            </View>
                                            <View style={styles.viewReportStaff}>
                                                <Text style={styles.textReportStaff}>
                                                    Expires: <FormatDateTime date={item.ExpirationDate} format={"MM/DD/YYYY"} />
                                                </Text>
                                            </View>
                                        </View>
                                    </LinearGradient>
                                    <View style={styles.viewIncidentDesc}>
                                        {/* <Text style={styles.textIncidentDesc}>
                                            {item.Announcement.replace(/<(?:.|\n)*?>/gm, '').replace(/^\s*&nbsp;/m, '')} */}
                                        {/* {item.Announcement} */}
                                        {/* </Text> */}
                                        <HTML source={{ html: item.Announcement }} />
                                    </View>
                                </View>
                            )
                        }}
                        onEndReached={this.onScrollHandler}
                        ListFooterComponent={this._renderFooter}
                        onEndReachedThreshold={1}
                        refreshControl={<RefreshControl refreshing={this.state.isRefreshing} onRefresh={this.onRefresh}
                        />}
                    >
                    </FlatList>
                </View>
            </SafeAreaView>
        )
    }
}