import React from 'react';
import {
  View,
  SafeAreaView,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  BackHandler,
  RefreshControl,
  ActivityIndicator,
  UIManager,
  LayoutAnimation,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {CheckBox} from 'react-native-elements';
//import {styles} from '../../assets/global-css/financial';
import {styles} from '../../../assets/global-css/financial';
function SurveyFields({type, formFields, isDisableOptions, globalCodeOptions, handleChange, fieldCount}){
    const isRequired = type.Required === 'Y'
    const columnName = `${fieldCount}`;
    const fieldName = `Column${type.DataTypeText}${columnName}`
    console.log("type contents******",type)
    switch (type.DataTypeText) {
        case 'Headers':
        return( 
        <View style={{marginBottom:hp("1%"),marginLeft:wp('2%')}}>
        <Text style={{fontSize:hp('3%')}}>{type.ColumnName}</Text>
      </View>)
        case 'HorizontalLine':
return(
    <View>
    <View
      style={{
        height: hp('0.1%'),
        backgroundColor: 'lightgray',
      }}></View>
  </View>
)
        case 'StraightText':
            return(
                <View style={{marginBottom:hp("1%"),marginLeft:wp('2%'),marginTop:hp('2%')}}>
                <Text style={{fontSize:hp('2%')}}>{type.ColumnName}</Text>
              </View>
            )
        case 'Varchar':
          return(
            <View>
            <Text>
              TextInput
            </Text>
        </View>
          )
        case 'CheckBox':
           return(
            <CheckBox
            containerStyle={styles.checboxContainerSty}
            key={type.Id}
            
            checked={formFields[fieldName]||false}
            // uncheckedIcon={<Image source={require('../../assets/images/unchecked_checkbox.png')}
           uncheckedIcon={<Image source={require('../../../assets/images/unchecked_checkbox.png')}
            style={styles.checboxIcon} />}
            checkedIcon={<Image source={require('../../../assets/images/check.png')}
                style={styles.checboxIcon} />}
           onPress={() => handleChange(type.DataTypeText)} 
            // onPress={()=>this.handleChange(item.DataTypeText,'')}
            />
           )
        case 'Date':
          return(
            <>
            {type.ShowTime=="Y"?
                  <View>
                  <Text>
                      showDateTimePicker
                  </Text>
              </View>
              :
              <View>
              <Text>
                  showDatePicker
              </Text>
          </View>
            }
            </>
          )
        case 'GlobalCode':
            
        case 'Integer':
        case 'Money':
            
        case 'TextArea':
        case 'Text':
            
        case 'ListBox':
         return(
            <View>
            <Text>
                showListBox component
            </Text>
        </View>
         )
    }

}
export default SurveyFields;