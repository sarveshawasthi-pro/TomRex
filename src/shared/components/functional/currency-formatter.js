import React from 'react';
import {Text} from 'react-native'
import { NumericFormat } from 'react-number-format';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
export function ReactNativeNumberFormat({ value }) {
  return (
    <NumericFormat
      value={value}
      displayType={'text'}
      thousandSeparator={true}
      prefix={'$'}
      fixedDecimalScale={true}
      decimalScale={2}
      renderText={formattedValue => <Text style={{fontSize:hp('1.9%'), width:'50%' }}>{ formattedValue}</Text>} 
    />
  );
}