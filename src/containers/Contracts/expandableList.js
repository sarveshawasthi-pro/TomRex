import React, {Component} from 'react';
import {Text, View, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {apiService} from '../../services/api.service';
import {Card} from 'react-native-elements';
import {styles as styles2} from '../../assets/global-css/financial';
import moment from 'moment';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
export default class Expandable_ListView extends Component {
  constructor() {
    super();

    this.state = {
      layout_Height: 0,
      sub_Category: [],
    };
  }

  getContractGoalActions = (goalId) => {
    const data = {
      ClientTreatmentPlanGoalId: goalId,
    };
    apiService.post('GETCONTRACTGOALACTIONS', data).then(
      (response) => {
        console.log('contract  goal actions', response.data);
        if (response.status == 200) {
          this.setState({
            sub_Category: response.data.ClientContractGoalActions,
          });
          // this.toggleLoader(false);

          // let contaractlist=[];
          // if( response.data.ClientContractGoals?.length>0){
          //   response.data.ClientContractGoals.map((item,index)=>{
          //      var newobj=Object.assign({},item,{expanded: false,})
          //      contaractlist.push(newobj)
          //   })
          //   console.log("new contractlist with expanded",contaractlist)
          //   this.setState({
          //      AccordionData: [...contaractlist]
          //   })
          // }
        }
      },
      (error) => {
        this.toggleLoader(false);
        if (error) {
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => this.props.navigation.navigate('Login'),
              },
            ]);
          } else {
            Alert.alert('Warning!', error, [
              {
                text: 'OK',
              },
            ]);
          }
        }
      },
    );
  };
  componentDidMount() {
    const contractdetailList = this.props.item;
    console.log('contractlist in expandable view', contractdetailList);
    this.getContractGoalActions(contractdetailList.ClientTreatmentPlanGoalId);
  }
  componentWillReceiveProps(nextProps) {
    if (nextProps.item.expanded) {
      this.setState(() => {
        return {
          layout_Height: null,
        };
      });
    } else {
      this.setState(() => {
        return {
          layout_Height: 0,
        };
      });
    }
  }

  shouldComponentUpdate(nextProps, nextState) {
    if (this.state.layout_Height !== nextState.layout_Height) {
      return true;
    }
    return false;
  }

  show_Selected_Category = (item) => {
    // Write your code here which you want to execute on sub category selection.
    Alert.alert(item);
  };

  render() {
    console.log('subcategory', this.state.sub_Category);

    return (
      <View style={styles.Panel_Holder}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={this.props.onClickFunction}
          style={styles.category_View}>
          <View
            style={{
              backgroundColor: 'lightgray',
              width: wp('90%'),
              flexDirection: 'row',
              // height: hp('16%'),
            }}>
            <View style={{width: wp('81%'), marginLeft: wp('2%')}}>
              <View style={styles2.viewAccountType}>
                <Text style={styles2.textAccountType}>Risk Factor</Text>
                <Text style={styles2.textAccountType}>
                  {this.props.item.RiskFactor}
                </Text>
              </View>
              <View style={styles2.viewAccountType}>
                <Text style={styles.textAccountType}>Goal</Text>

                <Text style={styles2.textAccountType}>
                  {this.props.item.Goal}
                </Text>
              </View>
            </View>
            <View
              style={{
                alignItems: 'flex-end',
                flexDirection: 'row',
                width: wp('7%'),
                paddingBottom: hp('2%'),
              }}>
              {this.props.item.expanded ? (
                <Image
                  source={require('../../assets/images/down-arrow.png')}
                  style={{
                    width: 25,
                    height: 25,
                    marginRight: wp('2%'),

                    marginRight: wp('2%'),
                    marginTop: hp('2%'),
                  }}
                />
              ) : (
                <Image
                  source={require('../../assets/images/next.png')}
                  style={{
                    width: 20,
                    height: 15,
                    justifyContent: 'flex-end',
                    alignItems: 'center',

                    marginTop: hp('2%'),
                  }}
                />
              )}
            </View>
          </View>
        </TouchableOpacity>

        <View
          style={{
            height: this.state.layout_Height,
            overflow: 'hidden',
            alignItems: 'center',
          }}>
          {/* {
              this.props.item.sub_Category.map((item, key) => (
   
                <TouchableOpacity key={key} style={styles.sub_Category_Text} onPress={this.show_Selected_Category.bind(this, item.name)}>
   
                  <Text> {item.name} </Text>
   
                  <View style={{ width: '100%', height: 1, backgroundColor: '#000' }} />
   
                </TouchableOpacity>
   
              ))
            } */}
          {this.state.sub_Category != null && this.state.sub_Category.length >=1 ?
            this.state.sub_Category.map((item, key) => (
              <Card containerStyle={{width: wp('90%')}}>
                <TouchableOpacity>
                  <View style={styles2.viewAccountType}>
                    <Text style={styles2.textAccountType}>Goal Action</Text>
                    <Text style={styles2.textAccountType}>{item.ACTION}</Text>
                  </View>
                  {item.StartDate !== null ? (
                    <View style={styles2.viewAccountType}>
                      <Text style={styles2.textAccountType}>Start Date</Text>

                      <Text style={styles2.textAccountType}>
                        {moment(item.StartDate).format('MM/DD/YYYY')}
                      </Text>
                    </View>
                  ) : null}

                  {item.ExpectedCompletionDate !== null ? (
                    <View style={styles2.viewAccountType}>
                      <Text style={styles2.textAccountType}>
                        Expected Completion Date
                      </Text>

                      <Text style={styles2.textAccountType}>
                        {moment(item.ExpectedCompletionDate).format(
                          'MM/DD/YYYY',
                        )}
                      </Text>
                    </View>
                  ) : null}

                  {item.ActualCompletionDate !== null ? (
                    <View style={styles2.viewAccountType}>
                      <Text style={styles2.textAccountType}>
                        Actual Completion Date
                      </Text>

                      <Text style={styles2.textAccountType}>
                        {moment(item.ActualCompletionDate).format('MM/DD/YYYY')}
                      </Text>
                    </View>
                  ) : null}
                </TouchableOpacity>
              </Card>
            ))
          :
          <View>
          <Text>No records found</Text>
          </View>
          }
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: Platform.OS === 'ios' ? 20 : 0,
    backgroundColor: '#F5FCFF',
  },

  iconStyle: {
    width: 30,
    height: 30,
    justifyContent: 'flex-end',
    alignItems: 'center',
    tintColor: '#fff',
    paddingRight: wp('2%'),
  },

  sub_Category_Text: {
    fontSize: 18,
    color: '#000',
    padding: 10,
  },

  category_Text: {
    textAlign: 'left',
    color: '#000000',
    fontSize: hp('1.7%'),
    padding: 10,
  },

  category_View: {
    marginVertical: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: '#FFFFFF',
  },

  Btn: {
    padding: 10,
    backgroundColor: '#FF6F00',
  },
});
