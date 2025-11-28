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
import {ReactNativeNumberFormat} from '../../shared/components/functional/currency-formatter';
import {styles} from '../../assets/global-css/home-index';
import ApiLoader from '../../shared/components/ui/api-loader';

export default class AccountSummaries extends Component {
  constructor() {
    super();
    this.state = {
      ClientId: '',
      accountsummaries: [],
      showmodal: false,
    };
  }
  InitialCall = async () => {
    let respo_storage = await AppStorage.getToken();
    this.setState({ClientId: respo_storage.data.ClientId});

    this.getAccountSummaries();
  };
  async componentDidMount() {
    this.focusListener = this.props.accountNavigation.addListener(
      'focus',
      async () => {
        this.InitialCall();
      },
    );
  }

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };
  componentWillUnmount() {
    this.focusListener();
  }

  getAccountSummaries = async () => {
    const {ClientId} = this.state;
    let loginResponse = await AppStorage.getToken();

    if (loginResponse.data.FinancialsType === 'R') {
      apiService.post('GETACCOUNTSUMMARIES', {ClientId: ClientId}).then(
        (response) => {
          if (response.status == 200) {
            this.toggleLoader(false);
            let AccountSummaries = response.data.AccountSummaries;
            this.setState({accountsummaries: AccountSummaries});
          }
        },
        (error) => {
          if (error) {
            this.toggleLoader(false);
          }
        },
      );
    } else {
      apiService
        .post('COMMUNITYACCOUNTSUMMARY', {ClientId: ClientId, AllAccounts: 0})
        .then(
          (response) => {
            if (response.status == 200) {
              this.toggleLoader(false);
              let AccountSummaries = response.data.CommunityAccountSummaries;
              this.setState({accountsummaries: AccountSummaries});
            }
          },
          (error) => {
            if (error) {
              this.toggleLoader(false);
            }
          },
        );
    }
  };

  AccountSummaryScreen = () => {
    this.props.accountNavigation.navigate('Accounts');
  };

  render() {
    const {isLoading, accountsummaries} = this.state;
    return (
      <View style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <View style={styles.innerMainContainer}>
          <View style={styles.cardInnerMainView}>
            <LinearGradient
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              colors={['#f16e3c', '#e3c94b']}
              style={styles.linearGradient}>
              <View style={styles.cardTitleMainView}>
                <View style={styles.viewCardIcon}>
                  <Image
                    source={require('../../assets/images/agenda.png')}
                    style={styles.cardIconStyle}
                  />
                </View>
                <View style={styles.viewCardTitle}>
                  <Text style={styles.textCardTitle}>Account Summary</Text>
                  <Text style={styles.textCardDescrp}>
                    Current balances in your financial accounts
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.TouchablecardArrowIcon}
                  onPress={() => this.AccountSummaryScreen()}>
                  <Image
                    source={require('../../assets/images/right-arrow.png')}
                    style={styles.cardArrowIcon}
                  />
                </TouchableOpacity>
              </View>
            </LinearGradient>
            <View style={styles.viewFlatList}>
              {accountsummaries !== null ? (
                <FlatList
                  data={accountsummaries}
                  contentContainerStyle={{flexGrow: 1}}
                  showsVerticalScrollIndicator={false}
                  //  horizontal={true}
                  nestedScrollEnabled={true}
                  keyExtractor={(item, index) => index.toString()}
                  ItemSeparatorComponent={() => (
                    <View style={styles.itemSeparatFlatList} />
                  )}
                  renderItem={({item, index}) => (
                    <View style={styles.innerFlatListView}>
                      <View style={styles.taskRowAccountMainView}>
                        <View style={styles.viewAccountDesc}>
                          <Text style={styles.textHeadLine}>
                            {item.Description.replace(/&amp;/g, '&')
                              .replace(/&lt;/g, '<')
                              .replace(/&gt;/g, '>')}
                          </Text>
                        </View>
                        <View style={styles.viewAccountBal}>
                          {item.Balance >= 0 ? (
                            <Text style={styles.textAccountBal}>
                              <ReactNativeNumberFormat value={item.Balance} />
                            </Text>
                          ) : (
                            <Text style={styles.textAccountBal}>
                              (<ReactNativeNumberFormat value={item.Balance} />)
                            </Text>
                          )}
                        </View>
                      </View>
                    </View>
                  )}></FlatList>
              ) : (
                <View style={styles.viewNoCardDetails}>
                  <Text>No active financial accounts</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
}
