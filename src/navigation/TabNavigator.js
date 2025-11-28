import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import OpenAccounts from '../containers/financial/open-accounts';
import CloseAccounts from '../containers/financial/close-account';

const Tab = createMaterialTopTabNavigator();

function TopTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarIndicatorStyle: { backgroundColor: 'white', height: 2 },
        tabBarLabelStyle: { color: '#FFFFFF' },
        tabBarStyle: { backgroundColor: '#2196F3' },
      }}
      initialRouteName="OPEN ACCOUNTS"
    >
      <Tab.Screen name="OPEN ACCOUNTS" component={OpenAccounts} />
      <Tab.Screen name="CLOSED ACCOUNTS" component={CloseAccounts} />
    </Tab.Navigator>
  );
}

export default TopTabNavigator;
