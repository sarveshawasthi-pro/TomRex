import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {StackRouteData} from './StackRouteData';
import {SPLASH_SCREEN} from './ScreenStringConstants';

const Stack = createStackNavigator();
const MainStackNavigator = (navigation, route) => {
  return (
    <Stack.Navigator
      initialRouteName={SPLASH_SCREEN}
      screenOptions={{
        headerShown: false,
      }}>
      {StackRouteData.map(item => {
        return (
          <Stack.Screen
            name={item.name}
            component={item.component}
            options={{
              gestureEnabled: false,
            }}
          />
        );
      })}
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
