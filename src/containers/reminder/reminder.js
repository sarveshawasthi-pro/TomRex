
import React, { Component } from 'react';
import { View, SafeAreaView, BackHandler } from 'react-native';
import Footer from "../../shared/components/ui/footer";
import Header from "../../shared/components/ui/header";
import TabNavigatorReminder from '../../navigation/TabNavigatorReminder';
import { styles } from '../../assets/global-css/financial';

export default class Reminder extends Component {
    constructor() {
        super();
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    }
    UNSAFE_componentWillMount() {
        this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
    }

    componentWillUnmount() {
        this.backHandler?.remove();
    }

    handleBackButtonClick() {
        this.props.navigation.goBack(null);
        return true;
    }

    render() {
        return (
            <SafeAreaView style={styles.mainContainerTabLayout}>
                <View style={styles.viewHeader}>
                    <Header drawerIcon={true} messageIcon={true} bellIcon={true} navigation={this.props.navigation} />
                </View>
                <TabNavigatorReminder />
            </SafeAreaView>
        )
    }
}
