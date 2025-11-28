import React, { Component } from 'react';
import { View, Text, FlatList, SafeAreaView, BackHandler, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import { apiService } from '../../services/api.service'
import { AppStorage } from '../../services/async-storage';
import LinearGradient from 'react-native-linear-gradient';
import Header from "../../shared/components/ui/header";
import ApiLoader from '../../shared/components/ui/api-loader';
import { styles } from '../../assets/global-css/positiveincidents';
import FormatDateTime from '../../shared/components/functional/date-time-formatter'

export default class PositiveIncidents extends Component {
    constructor() {
        super();
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = {
            Id: -1,
            ClientId: '',
            Days: -1,
            kioskPositiveIncidents: [],
            kioskPositiveIncidentsArr: [],
            isLoading: false,
            loadMore: false,
            limit: 8,
            page: 1
        }
    }

    UNSAFE_componentWillMount() {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
    }

    componentWillUnmount() {
        this.backHandler?.remove();
        this.focusListener();
    }

    handleBackButtonClick() {
        this.props.navigation.goBack(null);
        return true;
    }

    toggleLoader = (loading) => {
        this.setState({ isLoading: loading })
    }
    InitialCall = async () => {
        let respo_storage = await AppStorage.getToken();
        this.setState({ ClientId: respo_storage.data.ClientId })
        this.GetPositiveIncidents();
    }
    async componentDidMount() {
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.InitialCall();
        })
    }

    GetPositiveIncidents = () => {
        this.state.page = 1
        this.state.kioskPositiveIncidentsArr = []
        this.toggleLoader(true);
        const { Id, ClientId, Days } = this.state;
        apiService.post("GETPOSITIVEINCIDENTS", { Id: Id, ClientId: ClientId, Days: Days })
            .then((response) => {
                if (response.status == 200) {
                    this.setState({ kioskPositiveIncidents: response.data.positiveIncidentsList })
                    if (this.state.kioskPositiveIncidents !== null) {
                        this.paginate(this.state.kioskPositiveIncidents, this.state.page, this.state.limit);
                    }
                    this.toggleLoader(false);
                }
            }, (error) => {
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
            })
    }

    onScrollHandler = () => {
        this.paginate(this.state.kioskPositiveIncidents, this.state.page, this.state.limit);
    }
    paginate = (array, page_size, page_number) => {

        let loadMoreData = []
        loadMoreData = array.slice((page_size - 1) * page_number, page_number * page_size)
        if (loadMoreData.length !== 0) {
            this.state.kioskPositiveIncidentsArr.push(...loadMoreData)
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
        if (this.state.kioskPositiveIncidentsArr?.length !== 0) {
            this.componentDidMount();
            this.setState({ isRefreshing: false });
        }else{
            this.setState({ isRefreshing: false });
        }
    }
    render() {
        const { isLoading, Id, ClientId, Days, kioskPositiveIncidents, kioskPositiveIncidentsArr } = this.state;
        return (
            <SafeAreaView style={styles.mainContainer}>
                <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
                <View style={styles.headerContainer}>
                    <Header drawerIcon={true} messageIcon={true} bellIcon={true} navigation={this.props.navigation} />
                </View>
                <View style={styles.viewPositiveInci}>
                    <Text style={styles.textPositiveInci}>
                        Positive Incidents
                    </Text>
                </View>
                <View style={styles.flatListContainer}>
                    <FlatList data={kioskPositiveIncidentsArr}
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
                                                    {<FormatDateTime date={item.IncidentDateTime} format={"MM/DD/YYYY"} />}
                                                </Text>
                                                <Text style={styles.textDateTime}>
                                                    {item.IncidentType}
                                                </Text>
                                            </View>
                                            <View style={styles.viewReportStaff}>
                                                <Text style={styles.textReportStaff}>
                                                    {item.ReportingStaff}
                                                </Text>
                                            </View>
                                        </View>
                                    </LinearGradient>
                                    <View style={styles.viewIncidentDesc}>
                                        <Text style={styles.textIncidentDesc}>
                                            {item.IncidentDescription}
                                        </Text>
                                    </View>
                                </View>
                            )
                        }}
                        onEndReached={this.onScrollHandler}
                        ListFooterComponent={this._renderFooter}
                        onEndReachedThreshold={0.5}
                        refreshControl={<RefreshControl refreshing={this.state.isRefreshing} onRefresh={this.onRefresh}
                        />}>
                    </FlatList>
                </View>
            </SafeAreaView>
        )
    }
}