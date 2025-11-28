import React from 'react';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Text, View, Dimensions, FlatList, SafeAreaView, BackHandler, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import SearchBar from "react-native-dynamic-search-bar";
import { createFilter } from 'react-native-search-filter';
import { Linking } from 'react-native'
import Header from "../../shared/components/ui/header";
import ApiLoader from '../../shared/components/ui/api-loader'
import { apiService } from "../../services/api.service"
import { Card } from 'react-native-elements'
import { styles } from '../../assets/global-css//financial';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Platform } from 'react-native';

const KEYS_TO_FILTERS = ['Description', 'Name'];

export default class HelpfulLink extends React.Component {
    constructor() {
        super();
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = {
            HelpfulLinks: [],
            HelpfulLinksArr: [],
            isLoading: true,
            search: "",
            limit: 5,
            page: 1,
            loadMore: false,
            isRefreshing: false,
            paginationEnabled: true,
            emptyField: ''
        };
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

    filterList = () => {
        if (this.state.HelpfulLinks !== null) {
            this.setState({
                search: "",
                HelpfulLinksArr: this.state.HelpfulLinks,
            })
        }
    }

    toggleLoader = (loading) => {
        this.setState({ isLoading: loading })
    }

    searchUpdated(term) {
        this.setState({ emptyField: term })
        if (term == '') {
            this.setState({ paginationEnabled: true })
        }
        else {
            this.setState({ paginationEnabled: false })
        }
        if (this.state.HelpfulLinks !== null) {
            this.setState({
                HelpfulLinksArr: this.state.HelpfulLinks.filter(createFilter(term, KEYS_TO_FILTERS))
            })
        }

    }

    componentDidMount() {
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.state.emptyField = "",
                this.state.paginationEnabled = true
            this.GetHelpfulLinks();
        })
    }


    GetHelpfulLinks = () => {
        this.toggleLoader(true);
        this.state.page = 1
        this.state.HelpfulLinksArr = []
        apiService.post('GETHELPFULLINKS', { linkId: 0, }).then(response => {
            if (response.status == 200) {
                this.setState({
                    HelpfulLinks: response.data.HelpfulLinks,
                });
                if (this.state.HelpfulLinks !== null) {
                    this.paginate(this.state.HelpfulLinks, this.state.page, this.state.limit);
                }
                this.toggleLoader(false);
            }
        },
            error => {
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
            });
    }

    onScrollHandler = () => {
        this.paginate(this.state.HelpfulLinks, this.state.page, this.state.limit);
    }

    paginate = (array, page_size, page_number) => {
        let loadMoreData = []
        loadMoreData = array.slice((page_size - 1) * page_number, page_number * page_size)
        if (loadMoreData.length !== 0) {
            this.state.HelpfulLinksArr.push(...loadMoreData)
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
        if (this.state.HelpfulLinksArr?.length !== 0) {
            this.GetHelpfulLinks();
            this.setState({ isRefreshing: false });
        } else {
            this.setState({ isRefreshing: false });
        }
    }

    render() {
        const { HelpfulLinks, isLoading, paginationEnabled } = this.state;
        return (
            <SafeAreaView style={styles.mainContainer}>
                <View style={styles.viewHeader}>
                    <Header drawerIcon={true} messageIcon={true} bellIcon={true} navigation={this.props.navigation} />
                </View>
                <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
                <View elevation={1} style={styles.innerMainView}>
                    <View style={styles.accountsView}>
                        <Text style={styles.accountsText}> Helpful Links</Text>
                    </View>
                    <View style={styles.viewSerachBar}>
                        <SearchBar style={styles.serachBarStyle}
                            fontColor="lightgray"
                            fontSize={hp("2%")}
                            iconColor="#c6c6c6"
                            shadowColor="#282828"
                            cancelIconColor="#c6c6c6"
                            placeholder="Search"
                            searchIconImageStyle={{ height: hp('2%') }}
                            onChangeText={(text) => this.searchUpdated(text)}
                            onClearPress={() => this.filterList()}
                            value={this.state.emptyField !== "" ? this.state.emptyField : null}
                        />
                    </View>
                </View>
                <View style={[styles.innerContainer, { paddingBottom: '2%' }]}>
                    {this.state.HelpfulLinksArr?.length != 0 ? <View>
                        <FlatList
                            data={this.state.HelpfulLinksArr}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) =>
                                <Card>
                                    <View style={{ marginVertical: '2%' }}>
                                        <Text style={styles.openURLSty} onPress={() => { Linking.openURL(item.URL); }}>
                                            {item.Name}{'\n'}
                                        </Text>
                                        <Text>
                                            {item.Description}
                                        </Text>
                                    </View>
                                </Card>
                            }
                            onEndReached={paginationEnabled ? this.onScrollHandler : null}
                            ListFooterComponent={this._renderFooter}
                            onEndReachedThreshold={0.5}
                            refreshControl={<RefreshControl refreshing={this.state.isRefreshing} onRefresh={this.onRefresh}
                            />} />
                    </View> :
                        <View style={styles.emptyDataView}>
                            <Text style={styles.listItemText}>There are no helpful links to display</Text>
                        </View>}
                </View>
            </SafeAreaView>
        );
    }
}
