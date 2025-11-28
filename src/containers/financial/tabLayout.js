import React, {Component} from 'react';
import {View, Text, SafeAreaView, BackHandler} from 'react-native';
import {styles} from '../../assets/global-css/financial';
import Header from '../../shared/components/ui/header';
import TopTabNavigator from '../../navigation/TabNavigator';
import {AppStorage} from '../../services/async-storage';
export default class TabLayout extends Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      FinancialType: '',
    };
  }

  componentDidMount = async () => {
    let loginResponse = await AppStorage.getToken();
    this.setState({
      FinancialType: loginResponse.data.FinancialsType,
    });
  };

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
    const {FinancialType} = this.state;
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
        <TopTabNavigator />
      </SafeAreaView>
    );
  }
}
