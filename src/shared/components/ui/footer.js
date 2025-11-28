
import React from 'react';
import { Text, View,} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

  
    const Footer = () =>{
        return (
          <View style={{  width: '100%' ,height:"4%",backgroundColor:'transparent',justifyContent:'flex-start' }}>

          <Text style={{ fontSize: hp('1.7%'),  alignSelf: 'center', color: 'grey' }}>
          For support, please contact your agency's security staff.
        </Text>
       </View>
        );
      }  

export default Footer;


