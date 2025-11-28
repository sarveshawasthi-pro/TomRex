

import React, { Component } from 'react';
import {View,Modal, ActivityIndicator,Text,} from 'react-native';
import {styles} from '../../../assets/global-css/common'
const ApiLoader = props => {
  const {
    loading,
    ...attributes
  } = props;

  return (
    <Modal
      transparent={true}
      animationType={'none'}
      visible={props.visibility}
      onRequestClose={() => {console.log('close modal')}}>
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator
            animating={loading} color={props.loadingColor} size={'large'}/>
           <Text>Please wait...</Text>
        </View>
        
      </View>
    </Modal>
  )
}



export default ApiLoader;
