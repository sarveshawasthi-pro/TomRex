import React from 'react';
import {
  View,
  Modal,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Card} from 'react-native-elements';
import {styles} from '../../../../assets/global-css/agenda';
import FormatDateTime from '../../functional/date-time-formatter';
const HistoryModal = ({data, showHistoryModal, onClose}) => {
  const compareData = (columnName, previousRow, currentRow) => {
    if (previousRow) {
      return previousRow[columnName] !== currentRow[columnName];
    } else {
      return false;
    }
  };
  return (
    <Modal visible={showHistoryModal} transparent={true}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.3)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {data != null ? (
          <View
            style={{
              height: hp('75%'),
              width: wp('90%'),
              backgroundColor: '#FFFFFF',
              borderRadius: 5,
            }}>
            <View
              style={{
                height: hp('10%'),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '5%',
                backgroundColor: '#2196F3',
                borderTopLeftRadius: 5,
                borderTopRightRadius: 5,
              }}>
              <Text
                style={{
                  fontSize: hp('2.6%'),
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                }}>
                Agenda Detail History
              </Text>
              <TouchableOpacity onPress={() => onClose()}>
                <Image
                  source={require('../../../../assets/images/close.png')}
                  style={{
                    height: hp('5%'),
                    width: wp('4%'),
                    resizeMode: 'contain',
                    marginRight: '6%',
                  }}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                height: hp('55.5%'),
                backgroundColor: 'transparent',
                paddingVertical: '1%',
              }}>
              {/* {data!=null? */}
              <FlatList
                data={data}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={{flexGrow: 1}}
                renderItem={({item, index}) => {
                  // const isChanged = compareData(data[index - 1], item)
                  return (
                    <Card>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          margin: '2%',
                        }}>
                        <Text style={styles.cardTitle}>Leave Type</Text>
                        <Text
                          style={
                            compareData('LeaveType', data[index - 1], item)
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.LeaveType}
                        </Text>
                      </View>

                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          margin: '2%',
                        }}>
                        <Text style={styles.cardTitle}>
                          Scheduled Departure
                        </Text>
                        <Text
                          style={
                            compareData(
                              'ScheduledDeparture',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          <FormatDateTime
                            date={item.ScheduledDeparture}
                            format={'MM/DD/YYYY'}
                          />{' '}
                          {'\n'}
                          <FormatDateTime
                            date={item.ScheduledDeparture}
                            format={'hh:mm A'}
                          />
                        </Text>
                      </View>

                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Depart Trans Mode</Text>
                        <Text
                          style={
                            compareData(
                              'DepartTransMode',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.DepartTransMode}
                        </Text>
                      </View>

                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>
                          Depart Trans Details
                        </Text>
                        <Text
                          style={
                            compareData(
                              'DepartTransModeDetailsDescription',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.DepartTransModeDetailsDescription}
                        </Text>
                      </View>

                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>
                          Depart Trans Driver
                        </Text>
                        <Text
                          style={
                            compareData(
                              'DepartTransDriver',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.DepartTransDriver}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>
                          Depart Trans Vehicle
                        </Text>
                        <Text
                          style={
                            compareData(
                              'DepartTransVehicle',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.DepartTransVehicle}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Depart Travel Time</Text>
                        <Text
                          style={
                            compareData(
                              'DepartTravelTime',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.DepartTravelTime}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>
                          Return Trans Details
                        </Text>
                        <Text
                          style={
                            compareData(
                              'ReturnTransDetails',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.ReturnTransDetails}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>
                          Return Trans Driver
                        </Text>
                        <Text
                          style={
                            compareData(
                              'ReturnTransDriver',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.ReturnTransDriver}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>
                          Return Trans Vehicle
                        </Text>
                        <Text
                          style={
                            compareData(
                              'ReturnTransVehicle',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.ReturnTransVehicle}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Return Travel Time</Text>
                        <Text
                          style={
                            compareData(
                              'ReturnTravelTime',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.ReturnTravelTime}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Scheduled Return</Text>
                        <Text
                          style={
                            compareData(
                              'ScheduledReturn',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          <FormatDateTime
                            date={item.ScheduledReturn}
                            format={'MM/DD/YYYY'}
                          />{' '}
                          {'\n'}
                          <FormatDateTime
                            date={item.ScheduledReturn}
                            format={'hh:mm A'}
                          />
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Return Trans Mode</Text>
                        <Text
                          style={
                            compareData(
                              'ReturnTransMode',
                              data[index - 1],
                              item,
                            )
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.ReturnTransMode}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Request Status</Text>
                        <Text
                          style={
                            compareData('RequestStatus', data[index - 1], item)
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.RequestStatus}
                        </Text>
                      </View>

                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Denial Reason</Text>
                        <Text
                          style={
                            compareData('DenialReason', data[index - 1], item)
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.DenialReason}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Comments</Text>
                        <Text
                          style={
                            compareData('Comments', data[index - 1], item)
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          {item.Comments}
                        </Text>
                      </View>
                      <View style={styles.viewCardTitle}>
                        <Text style={styles.cardTitle}>Change Date</Text>
                        <Text
                          style={
                            compareData('LogDate', data[index - 1], item)
                              ? {backgroundColor: 'yellow', width: '46%'}
                              : styles.cardTitleDetails
                          }>
                          <FormatDateTime
                            date={item.LogDate}
                            format={'MM/DD/YYYY'}
                          />{' '}
                          {'\n'}
                          <FormatDateTime
                            date={item.LogDate}
                            format={'hh:mm A'}
                          />
                        </Text>
                      </View>
                    </Card>
                  );
                }}></FlatList>
            </View>
            <View
              style={{
                height: hp('9.5%'),
                backgroundColor: 'transparent',
                alignItems: 'flex-end',
                justifyContent: 'center',
                borderTopWidth: 0.3,
                borderTopColor: '#D6D6D6',
              }}>
              <TouchableOpacity
                onPress={onClose}
                style={{
                  height: '52%',
                  width: '20%',
                  backgroundColor: '#6C757D',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '7%',
                  borderRadius: 6,
                }}>
                <Text style={{fontSize: hp('2%'), color: '#FFFFFF'}}>
                  Close
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View
            style={{
              height: hp('50%'),
              width: wp('90%'),
              backgroundColor: '#FFFFFF',
              borderRadius: 5,
            }}>
            <View
              style={{
                height: hp('10%'),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '5%',
                backgroundColor: '#2196F3',
                borderTopLeftRadius: 5,
                borderTopRightRadius: 5,
              }}>
              <Text
                style={{
                  fontSize: hp('2.6%'),
                  fontWeight: 'bold',
                  color: '#FFFFFF',
                }}>
                Agenda Detail History
              </Text>
              <TouchableOpacity onPress={() => onClose()}>
                <Image
                  source={require('../../../../assets/images/close.png')}
                  style={{
                    height: hp('5%'),
                    width: wp('4%'),
                    resizeMode: 'contain',
                    marginRight: '6%',
                  }}
                />
              </TouchableOpacity>
            </View>
            <View
              style={{
                height: hp('30%'),
                backgroundColor: 'transparent',
                paddingVertical: '1%',
                justifyContent: 'center',
              }}>
              {/* {data!=null? */}

              <View
                style={{
                  height: hp('20%'),
                  backgroundColor: 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text style={{fontSize: hp('2.2')}}>
                  There are no records to display
                </Text>
              </View>
            </View>
            <View
              style={{
                height: hp('9.5%'),
                backgroundColor: 'transparent',
                alignItems: 'flex-end',
                justifyContent: 'center',
                borderTopWidth: 0.3,
                borderTopColor: '#D6D6D6',
              }}>
              <TouchableOpacity
                onPress={onClose}
                style={{
                  height: '52%',
                  width: '20%',
                  backgroundColor: '#6C757D',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '7%',
                  borderRadius: 6,
                }}>
                <Text style={{fontSize: hp('2%'), color: '#FFFFFF'}}>
                  Close
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
};
export default HistoryModal;
