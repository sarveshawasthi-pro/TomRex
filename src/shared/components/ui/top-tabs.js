import React, {useEffect, useState} from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {AppStorage} from '../../../services/async-storage';

const Tab = createMaterialTopTabNavigator();

const CommonTopTabs = ({tabs}) => {
  const [financialsType, setFinancialsType] = useState('');
  const [tabList, setTablist] = useState([]);

  useEffect(() => {
    setType();
  }, []);

  const setType = async () => {
    let loginResponse = await AppStorage.getToken();

    setFinancialsType(loginResponse.data.FinancialsType);
  };

  return (
    <>
      <Tab.Navigator
        swipeEnabled={false}
        tabBarOptions={{
          indicatorStyle: {backgroundColor: 'white', height: 2},
          labelStyle: {color: '#FFFFFF', fontSize: hp('1.4%')},
          style: {backgroundColor: '#2196F3'},
        }}
        initialRouteName={tabs[0]?.tabName}>
        {tabs.map(tab => {
          return <Tab.Screen name={tab.tabName} component={tab.component} />;
        })}
      </Tab.Navigator>
    </>
  );
};

export default CommonTopTabs;
