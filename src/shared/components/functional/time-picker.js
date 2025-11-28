import React from 'react';
import DateTimePickerModal from "react-native-modal-datetime-picker";


import {Platform } from 'react-native';
import moment from 'moment';


const TimePicker = ({ mode, isTimeVisible,CurrentTimeValue,  handleTimeConfirm, onCancel }) => {
    return (
        <DateTimePickerModal
            mode={mode}
            date={CurrentTimeValue}
            isVisible={isTimeVisible}
            display= {Platform.OS === 'ios'? "spinner": "default"}
            onConfirm={handleTimeConfirm}
            onCancel={onCancel}
        />
    
    )
}

export default TimePicker;