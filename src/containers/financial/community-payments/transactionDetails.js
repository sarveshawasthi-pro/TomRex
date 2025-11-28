import {
  Text,
  View,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {Component} from 'react';
import {Card} from 'react-native-elements';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Header from '../../../shared/components/ui/header';
export default class Payments extends Component {
  constructor() {
    super();
    this.state = {
      transactionDetails: [
        {
          status: 'Success',
          dateTime: '12/31/2022 10:00 AM',
          amount: '100',
        },
        {
          status: 'Failed',
          dateTime: '12/21/2022 10:25 AM',
          amount: '70',
        },
        {
          status: 'Success',
          dateTime: '12/10/2022 10:00 AM',
          amount: '50',
        },
        {
          status: 'Failed',
          dateTime: '12/31/2022 10:00 AM',
          amount: '100',
        },
      ],
    };
  }
  render() {
    return (
      <SafeAreaView style={{flex: 1, height: '100%'}}>
        <View
          style={{
            height: '8%',
            width: '100%',
            backgroundColor: '#2196F3',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Header
            drawerIcon={true}
            messageIcon={false}
            bellIcon={false}
            navigation={this.props.navigation}
          />
        </View>
        <View style={{height: '92%', width: '100%', alignItems: 'center'}}>
          <View
            style={{
              width: '100%',
              height: '40%',
              backgroundColor: '#2196F3',
              borderBottomLeftRadius: 30,
              borderBottomRightRadius: 30,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Image
              style={{
                height: hp('10%'),
                width: wp('30%'),
                resizeMode: 'contain',
              }}
              source={require('../../../assets/images/tick.png')}
            />
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: hp('2.8%'),
                fontWeight: '500',
                marginTop: hp('1%'),
              }}>
              Success
            </Text>

            <Text
              style={{
                color: '#FFFFFF',
                fontSize: hp('3.7%'),
                fontWeight: '500',
                marginTop: hp('1%'),
              }}>
              $740.70
            </Text>
          </View>
          <View
            elevation={3}
            style={{
              height: hp('30%'),
              alignItems: 'center',
              width: wp('95%'),
              backgroundColor: '#FFFFFF',
              marginTop: hp('1%'),
              borderWidth: 1,
              borderColor: 'lightgray',
              borderRadius: 5,
            }}>
            <View
              style={{
                width: wp('50%'),
                marginTop: hp('4%'),
                alignItems: 'flex-start',
              }}>
              <Text style={{fontSize: hp('2.0%'), fontWeight: '500'}}>
                Transaction Details
              </Text>
            </View>
            <View
              style={{
                height: hp('20%'),
                width: wp('70%'),
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: wp('55%'),
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  marginTop: hp('2%'),
                  marginHorizontal: wp('2%'),
                }}>
                <Text style={{fontWeight: '600'}}>Date :</Text>
                <Text>12/31/2022 10:00 AM</Text>
              </View>
              <View
                style={{
                  width: wp('55%'),
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  marginTop: hp('1%'),
                  marginHorizontal: wp('2%'),
                }}>
                <Text style={{fontWeight: '600'}}>Enrollement : </Text>
                <Text>24 hr Beta Detention </Text>
              </View>
              <View
                style={{
                  width: wp('55%'),
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  marginTop: hp('1%'),
                  marginHorizontal: wp('2%'),
                }}>
                <Text style={{fontWeight: '600'}}>Transaction Id : </Text>
                <Text>1234578329 </Text>
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }
}
