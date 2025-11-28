import React from 'react'
import { View, SafeAreaView, Text, FlatList, TouchableOpacity, Alert, ActivityIndicator, RefreshControl } from 'react-native'
import { createFilter } from 'react-native-search-filter';
import SearchBar from "react-native-dynamic-search-bar";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { styles } from '../../assets/global-css/financial';
import { apiService } from '../../services/api.service';
import { AppStorage } from '../../services/async-storage';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ReactNativeNumberFormat } from '../../shared/components/functional/currency-formatter';
import { Card } from 'react-native-elements';
import ApiLoader from '../../shared/components/ui/api-loader';

const KEYS_TO_FILTERS = ['AccountDescription', 'CurrentBalance', 'AccountDescription'];
class CloseAccounts extends React.Component {

    constructor() {
        super();
        this.state = {
            search: '',
            ClientId: '',
            closeAccountList: [],
            isLoading: false,
            closeAccountsArr: [],
            page: 1,
            limit: 4,
            isRefreshing: false,
            paginationEnabled: true,
            emptyField: ''
        }
    }
    InitialCall = async () => {
        let response = await AppStorage.getToken();
        let clientId = response.data.ClientId
        this.setState({ ClientId: clientId })
        this.GetClosedAccount();
    }
    componentDidMount = async () => {
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.state.emptyField = "",
            this.state.paginationEnabled = true
            this.InitialCall();
        })
    }

    componentWillUnmount() {
        this.focusListener();
    }

    GetClosedAccount = () => {
        this.toggleLoader(true);
        this.state.page = 1
        this.state.closeAccountsArr = []
        let data = { ClientId: this.state.ClientId, Closed: true };
        apiService.post("GETCLIENTRESIDENTFINANCIALACCOUNTS", data)
            .then(
                (response) => {
                    if (response.status == 200) {
                        this.setState({
                            closeAccountList: response.data.ClientResidentFinancialAccounts,
                        })
                        if (this.state.closeAccountList !== null) {
                            this.paginate(this.state.closeAccountList, this.state.page, this.state.limit);
                        }
                        this.toggleLoader(false);
                    }
                },
                (error) => {
                    if (error) {
                        Alert.alert('Warning!', 'Session expired. Please login again', [{
                            text: 'OK', onPress: () => this.props.navigation.navigate("Login")
                        }]);
                        this.toggleLoader(false);
                    }
                }
            );
    }
    toggleLoader = (loading) => {
        this.setState({
            isLoading: loading
        })
    }

    filterList = () => {
        if (this.state.closeAccountList !== null) {
            this.setState({
                search: "",
                closeAccountsArr: this.state.closeAccountList,
            })
        }
    }

    searchUpdated(term) {
        this.setState({ emptyField: term })
        if (term == '') {

            this.setState({ paginationEnabled: true })

        }
        else {
            this.setState({ paginationEnabled: false })

        }
        if (this.state.closeAccountList !== null) {
            this.setState({
                closeAccountsArr: this.state.closeAccountList.filter(createFilter(term, KEYS_TO_FILTERS))
            })
        }
    }

    onScrollHandler = () => {
        this.paginate(this.state.closeAccountList, this.state.page, this.state.limit);
    }

    paginate = (array, page_size, page_number) => {
        let loadMoreData = []
        loadMoreData = array.slice((page_size - 1) * page_number, page_number * page_size)
        if (loadMoreData.length !== 0) {
            this.state.closeAccountsArr.push(...loadMoreData)
            this.setState({ page: this.state.page + 1, loadMore: false })
        } else {
            this.setState({ loadMore: false })
        }
    }

    _renderFooter = () => {
        if (!this.state.loadMore) return null;
        return (
            <View style={{ width: '100%', height: '100%' }} >
                <ActivityIndicator animating size="large" color="#0288d5" />
            </View>
        );
    };

    onRefresh = () => {
        this.setState({ isRefreshing: true });
        if (this.state.closeAccountsArr?.length !== 0) {
            this.componentDidMount();
            this.setState({ isRefreshing: false });
        }else{
            this.setState({ isRefreshing: false });
        }
    }

    render() {
        const { isLoading, closeAccountsArr, paginationEnabled } = this.state;

        return (
            <SafeAreaView style={styles.mainContainer}>
                <View elevation={1} style={styles.innerMainView}>
                    <View style={styles.accountsView}>
                        <Text style={styles.accountsText}>Accounts</Text>
                    </View>
                    <View style={styles.viewSerachBar}>
                        <SearchBar
                            style={styles.serachBarStyle}
                            fontColor="lightgray"
                            fontSize={hp("2%")}
                            iconColor="#c6c6c6"
                            shadowColor="#282828"
                            cancelIconColor="#c6c6c6"
                            placeholder="Search "
                            searchIconImageStyle={{ height: hp('2%') }}
                            onChangeText={(text) => this.searchUpdated(text)}
                            onClearPress={() => this.filterList()}
                            value={this.state.emptyField !== "" ? this.state.emptyField : null}
                        />
                    </View>
                </View>
                <View style={styles.innerContainer}>
                    <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
                    {/* <View style={styles.flatListContainer}>
                            <View style={styles.bottomSubContainer}> */}
                    {closeAccountsArr?.length != 0 ?
                        <View>
                            <FlatList
                                data={this.state.closeAccountsArr}
                                keyExtractor={(item, index) => index.toString()}
                                renderItem={({ item }) => (
                                    <TouchableOpacity onPress={() =>
                                        // this.props.navigation.navigate('AccountDetail',
                                        //     { FinancialAccountId: item.ClientResidentFinancialAccountId })
                                        this.props.navigation.navigate('AccountDetail', { FinancialAccountDetails: item })
                                    }>
                                        <View style={styles.listItemContainer}>
                                            <Card>
                                                <View style={styles.viewAccountType}>
                                                    <Text style={styles.textAccountType}>
                                                        Account Type
                                                    </Text>
                                                    <Text style={styles.textAccountType}>{item.AccountDescription}</Text>

                                                </View>
                                                <View style={styles.viewAccountType}>
                                                    <Text style={styles.textAccountType}>
                                                        Current Balance
                                                    </Text>
                                                    <Text style={styles.textAccountType}> {item.CurrentBalance >= 0 ?
                                                        <ReactNativeNumberFormat value={item.CurrentBalance} />
                                                        :
                                                        <Text>(<ReactNativeNumberFormat value={item.CurrentBalance} />)</Text>
                                                    }</Text>

                                                </View>
                                            </Card>
                                        </View>
                                    </TouchableOpacity>
                                )}
                                onEndReached={paginationEnabled ? this.onScrollHandler : null}
                                ListFooterComponent={this._renderFooter}
                                onEndReachedThreshold={0.5}
                                refreshControl={<RefreshControl refreshing={this.state.isRefreshing} onRefresh={this.onRefresh}
                                />}>
                            </FlatList>
                        </View>
                        : <View style={styles.emptyDataView}>
                            <Text style={{ padding: '2%' }} >There are no financial accounts to display</Text>
                        </View>
                    }
                </View>
            </SafeAreaView>
        );
    }
}
export default CloseAccounts;
