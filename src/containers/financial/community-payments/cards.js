import {apiService} from '../../../services/api.service';
import {
  Text,
  View,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Alert,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import React, {Component} from 'react';
import {Card} from 'react-native-elements';
import ApiLoader from '../../../shared/components/ui/api-loader';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import UpdatePaymentModal from '../../../shared/components/ui/modal/update-payment-modal';
import AddPaymentModal from '../../../shared/components/ui/modal/add-payment-modal';
import {AppStorage} from '../../../services/async-storage';
export default class Cards extends Component {
  constructor() {
    super();
    this.state = {
      cardDetails: [],
      updateDetails: {},
      showPaymentModal: false,
      showAddPaymentModal: false,
      page: 1,
      limit: 4,
      loadMore: false,
      isRefreshing: false,
      isLoading: false,
      ClientId: '',
      Refresh: false,
    };
  }

  showPaymentModal = (item) => {
    // console.log("item",item)
    this.setState({
      showPaymentModal: true,
      updateDetails: item,
    });
  };

  onRefresh = () => {
    this.setState({isRefreshing: true});
    if (this.state.openAccountsArr?.length !== 0) {
      this.componentDidMount();
      this.setState({isRefreshing: false});
    } else {
      this.setState({isRefreshing: false});
    }
  };

  componentDidUpdate(prevProps, prevState) {
    // this.getCards()
  }
  componentDidMount() {
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        let respo_storage = await AppStorage.getToken();
        this.setState({
          ClientId: respo_storage.data.ClientId,
        });
        this.getCards();
        console.log('focus listner');
      },
    );
  }
  componentWillUnmount() {
    this.focusListener();
  }

  _renderFooter = () => {
    if (!this.state.loadMore) return null;
    return (
      <View style={{width: '100%', height: '100%'}}>
        <ActivityIndicator animating size="large" color="#0288d5" />
      </View>
    );
  };

  showCardNumber = (cardNum) => {
    let length = cardNum?.toString().length;
    if (length === 4) {
      return cardNum;
    } else if (length === 3) {
      return '0' + cardNum?.toString();
    } else if (length === 2) {
      return '00' + cardNum?.toString();
    } else if (length === 1) {
      return '000' + cardNum?.toString();
    } else if (length === 0) {
      return '0000' + cardNum?.toString();
    }
  };

  getCards = () => {
    console.log('get cards called');
    let data = {
      ClientId: this.state.ClientId,
    };
    this.toggleLoader(true);
    apiService.post('GETPAYMENTMETHODS', data).then(
      (response) => {
        console.log('PAYMENT METHODS', response.data);
        if (response.status == 200) {
          this.toggleLoader(false);
          this.setState({
            cardDetails: response.data.ClientPaymentMethods,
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

  HideUpdateModal = () => {
    this.setState({
      showPaymentModal: false,
    });
  };

  componentWillUnmount() {
    // this.focusListener();
    // BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
  }
  HideAddPaymentModal = () => {
    this.setState({
      showAddPaymentModal: false,
    });
  };
  deleteCard = (item) => {
    this.toggleLoader(true);
    let data = {
      ClientId: this.state.ClientId,
      CustomerVaultId: item.CustomerVaultId,
    };

    apiService.post('DELETEPAYMENTMETHOD', data).then(
      (response) => {
        if (response.status == 200) {
          this.toggleLoader(false);
          this.getCards();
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

  toggleLoader = (loading) => {
    this.setState({isLoading: loading});
  };

  removecard = (item) => {
    Alert.alert(
      'Alert!',
      'Are you sure you want to remove this payment method?',
      [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        {
          text: 'YES',
          onPress: () => this.deleteCard(item),
        },
      ],
    );
  };

  showAddCardModal = () => {
    this.setState({
      showAddPaymentModal: true,
    });
  };
  render() {
    const {isLoading, cardDetails, updateDetails} = this.state;
    console.log('update card details', updateDetails);
    return (
      <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        {updateDetails != {} ? (
          <UpdatePaymentModal
            showModal={this.state.showPaymentModal}
            onClose={() => this.HideUpdateModal()}
            cardDetails={updateDetails}
            navigation={this.props.navigation}
            title={'Update Card Details'}
            updateState={() => this.getCards()}
          />
        ) : null}

        <AddPaymentModal
          showModal={this.state.showAddPaymentModal}
          onClose={() => this.HideAddPaymentModal()}
          updateState={() => this.getCards()}
          navigation={this.props.navigation}
          title={'Add Card Details'}
        />
        {cardDetails?.length > 0 ? (
          <FlatList
            data={cardDetails}
            extraData={this.state.Refresh}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <TouchableOpacity>
                <View style={styles.cardContainer}>
                  <Card containerStyle={{borderRadius: 10}}>
                    <View style={styles.cardInnercontainer}>
                      <View style={styles.subcontainer1}>
                        <View style={styles.cardNoContainer}>
                          <View style={styles.hiddenCardno}>
                            <Text style={styles.hiddenCardnoText}>
                              **** **** ****
                            </Text>
                          </View>
                          <Text style={styles.cardnoText}>
                            {this.showCardNumber(item.CardNumber)}
                          </Text>
                        </View>
                      </View>
                      <View style={styles.subcontainer2}>
                        <View style={styles.cardTypeView}>
                          <Text style={styles.cardTypeText}>
                            {item.CardType.toUpperCase()}
                          </Text>
                        </View>
                        <View style={styles.cardExpConatiner}>
                          <Text style={{color: 'gray'}}>
                            {item.CcExp.substring(0, 2)}/
                            {item.CcExp.substring(2)}
                          </Text>
                          <Text style={styles.cardExpPlaceholder}>
                            Exp. Date
                          </Text>
                        </View>
                      </View>
                      <View style={styles.updatebtnmainContainer}>
                        <TouchableOpacity
                          style={styles.updatebtnContainer}
                          onPress={() => this.showPaymentModal(item)}>
                          <Text style={styles.updatebtnText}>Update</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.removebtnContainer}
                          onPress={() => this.removecard(item)}>
                          <Text style={styles.removebtnText}>Remove</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Card>
                </View>
              </TouchableOpacity>
            )}
            ListFooterComponent={this._renderFooter}
            onEndReachedThreshold={0.5}
            refreshControl={
              <RefreshControl
                refreshing={this.state.isRefreshing}
                onRefresh={this.onRefresh}
              />
            }></FlatList>
        ) : (
          <View style={styles.norecordContainer}>
            <Text>Please add a payment method</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.plusbtnContainer}
          onPress={() => this.showAddCardModal()}>
          <Image
            style={styles.addbtnImage}
            source={require('../../../assets/images/plus.png')}
          />
        </TouchableOpacity>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  cardContainer: {
    alignItems: 'center',
    marginBottom: '3%',
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInnercontainer: {
    flex: 1,
    width: wp('80%'),
    height: hp('20%'),
    alignItems: 'center',
  },
  cardNoContainer: {
    width: wp('70%'),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  hiddenCardno: {
    height: hp('4%'),
    width: wp('45%'),
    alignItems: 'center',
    marginTop: hp('0.5%'),
  },
  hiddenCardnoText: {
    fontSize: hp('3.5%'),
    color: 'gray',
  },

  cardnoText: {
    fontSize: hp('3.5%'),
    textAlignVertical: 'top',
    color: 'gray',
  },
  subcontainer1: {
    width: wp('70%'),
    height: hp('5%'),
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  subcontainer2: {
    width: wp('60%'),
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTypeView: {
    alignItems: 'center',
    width: wp('40%'),
    height: hp('6%'),
    justifyContent: 'center',
  },
  cardTypeText: {
    fontSize: hp('2.3%'),
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cardExpConatiner: {
    width: wp('30%'),
    alignItems: 'center',
    height: hp('5%'),
    justifyContent: 'center',
  },
  cardExpPlaceholder: {fontSize: hp('1.7%'), color: 'gray'},
  updatebtnmainContainer: {
    flexDirection: 'row',
    height: hp('7%'),
    width: wp('88%'),
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  updatebtnContainer: {
    backgroundColor: '#2196F3',
    height: hp('5%'),
    width: wp('40%'),
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updatebtnText: {color: '#FFFFFF', fontWeight: '500'},
  removebtnContainer: {
    backgroundColor: '#2196F3',
    height: hp('5%'),
    width: wp('40%'),
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removebtnText: {color: '#FFFFFF', fontWeight: '500'},
  norecordContainer: {
    height: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusbtnContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#2196F3',
    borderWidth: 2,
    borderRadius: 50,
    borderColor: '#FFFFFF',
    position: 'absolute',
    bottom: '2%',
    right: '4%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addbtnImage: {height: hp('3%'), width: wp('5%'), resizeMode: 'contain'},
});
