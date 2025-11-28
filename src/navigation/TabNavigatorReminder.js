import React from "react";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import NotCompleted from '../containers/reminder/NotCompleted'
import Completed from '../containers/reminder/Completed'
const Tab = createMaterialTopTabNavigator()


function TabNavigatorReminder() {

  return (
    <Tab.Navigator
      tabBarOptions={{
        indicatorStyle: { backgroundColor: 'white', height: 2 },
        labelStyle: { color: '#FFFFFF' },
        style: { backgroundColor: '#2196F3' }
      }}
      initialRouteName="Not Completed">
      <Tab.Screen name="Not Completed" component={NotCompleted} />
      <Tab.Screen name="Completed" component={Completed} />
    </Tab.Navigator>
  );

}


export default TabNavigatorReminder;