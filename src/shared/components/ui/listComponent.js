import React, {Component} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Alert,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
const screenWidth = Math.round(Dimensions.get('window').width);
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
//type Props = {};
var selectedValues = [];
export default class ItemListView extends Component {
  constructor(props) {
    super(props);

    this.GetListItem = this.GetListItem.bind(this);
    this.state = {
      item: this.props.item,
      index: this.props.index,
      name: this.props.name,
      selected: this.props.selectedList,
      
    };
  }
 
  //This function will update state and update UI and call function from Main call to update original list
  GetListItem(item,name) {
  
    // this.setState({selected:[...this.state.selected,item.key]})
    this.props.updateList(item)
    // }
    
    // console.log("state Item",this.state.item,this.state.name)
    // console.log("item,name",item,name)
    //   item.name=name
    //   item.isSelected = !this.state.item.isSelected;
    //   console.log('Selected', this.state.item.isSelected);
    //   const {selected} = this.state;
  
    //   this.setState({item: item});

   

    // if (this.state.item.isSelected) {
    //   console.log('Item++++', item);
    //   selectedValues.push({name: this.state.name, value: item.Id});
    //   this.setState({
    //     selected: selectedValues,
    //   });
    //   console.log('selected values', selectedValues);
    //   this.props.updateList(selectedValues, this.props.name);
    // } else if (!this.state.item.isSelected) {
    //   selectedValues.filter((item,index) => {
    //     if (item.name === this.props.name && item.value===item.value) {
    //       console.log('remove', item,index);
    //       selectedValues.splice(index, 1);
    //     }
    //   });
    //   this.setState({
    //     selected: selectedValues,
    //   });
    //   console.log('selected values', selectedValues);
    //   this.props.updateList(selectedValues, this.props.name);
    // }

    // console.log("selected values",selectedValues)
  }
getSelected=(name)=>{
  console.log("inside getSelected",this.state.selected)
  this.state.selected.filter((item1)=>{
    if(item1.name===name)
     console.log("inside getSelected",item1,name)
      return true
    
  })
}
  render() {
    
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={{}}
          activeOpacity={0.9}
          onPress={this.GetListItem.bind(this, this.state.item,this.state.name)}>
            <View
              style={{
                margin: 5,
                width: screenWidth - 10,
              backgroundColor: this.props.selectedList && this.props.selectedList.includes(this.state.item.key) ? "#74B0F7" : "#FFF"
                // backgroundColor: this.getSelected(this.state.name)
                //   ? '#74B0F7'
                //   : '#FFF',
              }}>
              <Text style={styles.welcomeHeader}>
                {' '}
                {this.state.item.value}{' '}
              </Text>
              {/* <Text style={styles.welcome}> {this.state.item.p_title} </Text> */}
            </View>
          
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    // justifyContent: 'center',
    // alignItems: 'flex-start',

  },
  welcome: {
    flex: 1,
    fontSize: 20,
    textAlign: 'center',
    margin: 5,
  },
  welcomeHeader: {
    flex: 1,
    fontSize: hp('2%'),
    textAlign: 'left',
    margin: 5,
  },
  instructions: {
    textAlign: 'center',
    color: '#333333',
    marginBottom: 5,
  },
});
