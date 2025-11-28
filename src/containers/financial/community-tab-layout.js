import React, {Component} from 'react';
import {View, Text, SafeAreaView, BackHandler} from 'react-native';
import {styles} from '../../assets/global-css/financial';
import Header from '../../shared/components/ui/header';
import CommonTopTabs from '../../shared/components/ui/top-tabs';
import CommunityActiveAccounts from './community-financials-active';
import CommunityInactiveAccounts from './community-financial-Inactive';
import Payments from '../financial/community-payments/payments';
import Cards from '../financial/community-payments/cards';
export default class CommunityTabLayout extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      FinancialType: '',
      tabList: [
        {tabName: 'OPEN ACCOUNTS', component: CommunityActiveAccounts},
        {tabName: 'CLOSED ACCOUNTS', component: CommunityInactiveAccounts},
        {tabName: 'PAYMENTS', component: Payments},
        {tabName: 'CARDS', component: Cards},
      ],
    };
  }

  // UNSAFE_componentWillMount() {
  //   this.focusListener = this.props.navigation.addListener(
  //     'focus',
  //     async () => {
  //       let touchableInactive = false;
  //       if (!touchableInactive) {
  //         this.touchableInactive = true;
  //         BackHandler.addEventListener(
  //           'hardwareBackPress',
  //           this.handleBackButtonClick.bind(this),
  //         );
  //       }
  //     },
  //   );
  // }

  // componentWillUnmount() {
  //   BackHandler.removeEventListener(
  //     'hardwareBackPress',
  //     this.handleBackButtonClick,
  //   );
  //   this.focusListener();
  // }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }
  render() {
    //  const {FinancialType}=this.state
    return (
      <SafeAreaView style={styles.mainContainerTabLayout}>
        <View style={styles.viewHeader}>
          <Header
            drawerIcon={true}
            messageIcon={true}
            bellIcon={true}
            navigation={this.props.navigation}
          />
        </View>
        <CommonTopTabs tabs={this.state.tabList} />
      </SafeAreaView>
    );
  }
}
