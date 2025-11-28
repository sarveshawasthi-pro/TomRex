import React from 'react';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { Platform } from 'react-native';

const CalenderPicker = ({
  mode,
  isDateVisible,
  handleDateConfirm,
  onCancel,
  date,
}) => {
  return (
    <DateTimePickerModal
      mode={mode}
      date={date}
      isVisible={isDateVisible}
      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
      onConfirm={handleDateConfirm}
      onCancel={onCancel}
    />
  );
};

export default CalenderPicker;
