import React, {Component} from 'react';
import {View, Text, SafeAreaView, BackHandler} from 'react-native';
import {styles} from '../../../assets/global-css/financial';
import Header from '../../../shared/components/ui/header';
import CommonTopTabs from '../../../shared/components/ui/top-tabs';
import {AppStorage} from '../../../services/async-storage';
import Payments from './payments';
import Cards from './cards';

export default class Wallet extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      FinancialType: '',
      tabList: [
        {tabName: 'Payments', component: Payments},
        {
          tabName: 'Cards',
          component: Cards,
        },
      ],
      initialRoute: '',
    };
  }

  componentDidMount() {
    this.focusListener = this.props.navigation.addListener('focus', () => {
      console.log('initialRoute', this.props.route.params);
    });
  }

  UNSAFE_componentWillMount() {
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        let touchableInactive = false;
        if (!touchableInactive) {
          this.touchableInactive = true;
          if (this.focusBackHandler) {
            this.focusBackHandler.remove();
          }
          this.focusBackHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            this.handleBackButtonClick.bind(this),
          );
        }
      },
    );
  }

  componentWillUnmount() {
    this.focusBackHandler?.remove();
    this.focusListener();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }
  render() {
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
