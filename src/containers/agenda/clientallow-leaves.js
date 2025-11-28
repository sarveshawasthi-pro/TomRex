import React, { Component } from 'react';
import { View, Text, SafeAreaView, BackHandler } from 'react-native';
import Header from "../../shared/components/ui/header";

export default class ClientAllowLeaves extends Component {
    constructor() {
        super();
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = {

        }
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

        return (<SafeAreaView style={{ flex: 1 }}>
            <View style={{ height: '8%', width: '100%', backgroundColor: '#2196F3', justifyContent: 'center', alignItems: 'center' }}>
                <Header drawerIcon={true} messageIcon={true} bellIcon={true} navigation={this.props.navigation} />
            </View>
            <View style={{ height: '92%', width: '100%', alignItems: 'center', justifyContent: 'center' }}>
                <Text>Client Allow Leaves Screen</Text>
            </View></SafeAreaView>
        )
    }
}