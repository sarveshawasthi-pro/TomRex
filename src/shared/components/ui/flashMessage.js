import React from 'react';
import { Text, View,} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { showMessage } from "react-native-flash-message";



const Flash_Message = () =>{
    return (
        showMessage({
            message: "Please select value",
            type: "info",
            backgroundColor: "black",
            hideStatusBar: false
            ,
        })
    );
  } 
export default Flash_Message;