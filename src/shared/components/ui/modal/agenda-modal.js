import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import FormatDateTime from '../../functional/date-time-formatter';
// import { useNavigation } from '@react-navigation/native';
// const navigation = useNavigation();

import {useNavigation} from '@react-navigation/native';

const AgendaDetailModal = ({showModal, onClose, agenda}) => {
  const navigation = useNavigation();
  let AgendaDetail = [];
  AgendaDetail.push(agenda);
  const navigateTo = () => {
    onClose();
    navigation?.navigate('Agendas');
  };
  console.log('agenda data is here', agenda);
  return (
    <Modal visible={showModal} transparent={true}>
      <View style={agendaStyles.main}>
        <View style={agendaStyles.headerView}>
          <View style={agendaStyles.headerTitle}>
            <Text style={agendaStyles.headerText}>Agenda Details</Text>
            <TouchableOpacity onPress={() => onClose()}>
              <Image
                source={require('../../../../assets/images/close.png')}
                style={agendaStyles.closeImage}
              />
            </TouchableOpacity>
          </View>
          <View style={agendaStyles.flatView}>
            <FlatList
              data={AgendaDetail}
              contentContainerStyle={{flexGrow: 1}}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => {
                console.log('Denial', item?.clientLeave);
                let clientLeave = item?.clientLeave,
                  clientLeaveSchedules = item?.clientLeaveSchedules;
                return (
                  <View>
                    <Text style={agendaStyles.descView}>
                      {clientLeave?.LeaveTypeDescription}
                    </Text>
                    <View style={agendaStyles.departView}>
                      <View style={agendaStyles.departView1}>
                        <Text>Scheduled Departure:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>
                          <FormatDateTime
                            date={clientLeave?.ScheduledDeparture}
                            format={'MM/DD/YYYY hh:mm A'}
                          />
                        </Text>
                      </View>
                    </View>
                    <View style={agendaStyles.transportView}>
                      <View style={agendaStyles.transportSubView}>
                        <Text>Transportation:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>
                          {clientLeave?.DepartTransModeDetailsDescription}
                        </Text>
                      </View>
                    </View>
                    <View style={agendaStyles.detailsView}>
                      <View style={agendaStyles.detailsView2}>
                        <Text>Details:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>{clientLeave?.DepartTransDetails}</Text>
                      </View>
                    </View>
                    {clientLeave?.DepartTransModeDetailsDescription ===
                      'Car' && (
                      <View>
                        <View style={agendaStyles.carView}>
                          <View style={agendaStyles.driverVehicle}>
                            <Text>Driver:</Text>
                          </View>
                          <View style={agendaStyles.driverVehicleText}>
                            <Text>
                              {clientLeave?.DepartTransDriverName !== null
                                ? clientLeave?.DepartTransDriverName
                                : ''}
                            </Text>
                          </View>
                        </View>
                        <View style={agendaStyles.vehicleView}>
                          <View style={agendaStyles.driverVehicle}>
                            <Text>Vehicle:</Text>
                          </View>
                          <View style={agendaStyles.driverVehicleText}>
                            <Text>
                              {clientLeave?.DepartTransportVehicleDescription}
                            </Text>
                          </View>
                        </View>
                      </View>
                    )}

                    <View style={agendaStyles.travelTimeView}>
                      <View style={agendaStyles.detailsView2}>
                        <Text>Travel Time:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>{clientLeave?.DepartTravelTime}</Text>
                      </View>
                    </View>
                    <View style={agendaStyles.detailsView}>
                      <View style={agendaStyles.detailsView2}>
                        <Text>Scheduled Return:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>
                          <FormatDateTime
                            date={clientLeave?.ScheduledReturn}
                            format={'MM/DD/YYYY hh:mm A'}
                          />
                        </Text>
                      </View>
                    </View>
                    <View style={agendaStyles.travelTimeView}>
                      <View style={agendaStyles.detailsView2}>
                        <Text>Transportation:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>
                          {clientLeave?.ReturnTransModeDetailsDescription}
                        </Text>
                      </View>
                    </View>
                    <View style={agendaStyles.detailsView}>
                      <View style={agendaStyles.detailsView2}>
                        <Text>Details:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>{clientLeave?.ReturnTransDetails}</Text>
                      </View>
                    </View>

                    {clientLeave?.ReturnTransModeDetailsDescription ===
                      'Car' && (
                      <View>
                        <View style={agendaStyles.carView}>
                          <View style={agendaStyles.driverVehicle}>
                            <Text>Driver:</Text>
                          </View>
                          <View style={agendaStyles.driverVehicleText}>
                            <Text>
                              {clientLeave?.ReturnTransDriverName !== null
                                ? clientLeave?.ReturnTransDriverName
                                : ''}
                            </Text>
                          </View>
                        </View>
                        <View style={agendaStyles.vehicleView}>
                          <View style={agendaStyles.driverVehicle}>
                            <Text>Vehicle:</Text>
                          </View>
                          <View style={agendaStyles.driverVehicleText}>
                            <Text>
                              {clientLeave?.ReturnTransportVehicleDescription}
                            </Text>
                          </View>
                        </View>
                      </View>
                    )}

                    <View style={agendaStyles.travelTimeView}>
                      <View style={agendaStyles.detailsView2}>
                        <Text>Travel Time:</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>{clientLeave?.ReturnTravelTime}</Text>
                      </View>
                    </View>
                    <View style={agendaStyles.destinationView} />
                    <Text style={agendaStyles.destinationText}>
                      Destination(s)
                      {clientLeaveSchedules?.length > 0 ? '' : ' : None'}
                    </Text>
                    {clientLeaveSchedules?.length > 0
                      ? clientLeaveSchedules.map((item, i) => {
                          // getDestinationAddress(item.DestinationId,i)
                          return (
                            <View key={i}>
                              <View style={agendaStyles.flatListDest}>
                                <View style={agendaStyles.flatListDesttext}>
                                  <Text>Destination:</Text>
                                </View>
                                <View style={agendaStyles.flatListDestItem}>
                                  <Text>{item?.Destination}</Text>
                                </View>
                              </View>

                              <View style={agendaStyles.addressView}>
                                <View style={agendaStyles.flatListDesttext}>
                                  <Text>Address:</Text>
                                </View>
                                <View style={agendaStyles.flatListDestItem}>
                                  <Text>{item?.Address}</Text>
                                </View>
                              </View>

                              <View style={agendaStyles.flatListDest}>
                                <View style={agendaStyles.flatListDesttext}>
                                  <Text>Start Date:</Text>
                                </View>
                                <View style={agendaStyles.flatListDestItem}>
                                  <Text>
                                    <FormatDateTime
                                      date={item?.StartDate}
                                      format={'MM/DD/YYYY hh:mm A'}
                                    />
                                  </Text>
                                </View>
                              </View>
                              <View style={agendaStyles.endDateView}>
                                <View style={agendaStyles.flatListDesttext}>
                                  <Text>End Date:</Text>
                                </View>
                                <View style={agendaStyles.flatListDestItem}>
                                  <Text>
                                    <FormatDateTime
                                      date={item?.EndDate}
                                      format={'MM/DD/YYYY hh:mm A'}
                                    />
                                  </Text>
                                </View>
                              </View>

                              {item?.ReturnsToCenter === 'N' && (
                                <View>
                                  <View style={agendaStyles.returnView1}>
                                    <View style={agendaStyles.returnTrans}>
                                      <Text>Transportation:</Text>
                                    </View>
                                    <View style={agendaStyles.transMode}>
                                      <Text>{item?.TransMode}</Text>
                                    </View>
                                  </View>
                                  {item?.TransMode === 'Car' && (
                                    <View style={agendaStyles.drivertextView}>
                                      <View style={agendaStyles.driverText}>
                                        <Text>Driver:</Text>
                                      </View>
                                      <View style={agendaStyles.transDriver2}>
                                        <Text>{item?.TransDriver}</Text>
                                      </View>
                                    </View>
                                  )}
                                  <View style={agendaStyles.travelView2}>
                                    <View style={agendaStyles.returnTrans}>
                                      <Text>Travel Time:</Text>
                                    </View>
                                    <View style={agendaStyles.transMode}>
                                      <Text>{item?.TravelTime}</Text>
                                    </View>
                                  </View>
                                  {item?.TransMode === 'Car' && (
                                    <View style={agendaStyles.drivertextView}>
                                      <View style={agendaStyles.driverText}>
                                        <Text>Vehicle:</Text>
                                      </View>
                                      <View style={agendaStyles.transDriver2}>
                                        <Text>{item?.Vehicle}</Text>
                                      </View>
                                    </View>
                                  )}
                                </View>
                              )}
                              <View style={agendaStyles.flatListDest}>
                                <View style={agendaStyles.flatListDesttext}>
                                  <Text>Comments:</Text>
                                </View>
                                <View style={agendaStyles.flatListDestItem}>
                                  <Text>
                                    {item?.Comments ? item?.Comments : 'N/A'}
                                  </Text>
                                </View>
                              </View>
                              {item?.ClientPhoneRequired === 'Y' && (
                                <View style={agendaStyles.endDateView}>
                                  <View style={{paddingHorizontal: '5%'}}>
                                    <Text>
                                      You must have your phone with you at all
                                      times at this location
                                    </Text>
                                  </View>
                                </View>
                              )}
                              <View style={agendaStyles.emptyComment} />
                            </View>
                          );
                        })
                      : null}

                    <View style={agendaStyles.detailsView}>
                      <View style={agendaStyles.detailsView2}>
                        <Text style={{fontWeight: 'bold'}}>Request Status</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text>
                          {clientLeave?.RequestStatusDescription}
                          {clientLeave?.RequestStatusDescription === 'Deny' ||
                          (clientLeave?.RequestStatusDescription ===
                            'Pending' &&
                            clientLeave?.DenialReason)
                            ? ' (' + clientLeave?.DenialReason + ')'
                            : ''}
                        </Text>
                      </View>
                    </View>
                    <View style={agendaStyles.commentView} />
                    <View style={agendaStyles.travelTimeView}>
                      <View style={agendaStyles.commentView2}>
                        <Text style={{fontWeight: 'bold'}}>Comments</Text>
                      </View>
                      <View style={agendaStyles.departfullView}>
                        <Text style={{fontSize: hp('1.8%')}}>
                          {clientLeave?.Comments
                            ? clientLeave?.Comments
                            : 'N/A'}
                        </Text>
                      </View>
                    </View>
                    {/* {clientLeaveSchedules?.length > 0
                      ? clientLeaveSchedules.map((item, i) => {
                          return (
                            <>
                              {item?.ClientPhoneRequired === 'Y' && (
                                <View style={agendaStyles.endDateView}>
                                  <View style={{paddingHorizontal: '5%'}}>
                                    <Text style={{fontWeight: 'bold'}}>
                                      You must have your phone with you at all
                                      times at this location
                                    </Text>
                                  </View>
                                </View>
                              )}
                            </>
                          );
                        })
                      : null} */}
                  </View>
                );
              }}></FlatList>
          </View>
          <View style={agendaStyles.footerView}>
            <TouchableOpacity
              style={agendaStyles.goView}
              onPress={() => navigateTo()}>
              <Text style={agendaStyles.goText}>Go</Text>
              <Image
                source={require('../../../../assets/images/right-arrow.png')}
                style={agendaStyles.arrowImage}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={agendaStyles.closeView}
              onPress={() => onClose()}>
              <Text style={agendaStyles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AgendaDetailModal;

const agendaStyles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerView: {
    height: hp('70%'),
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  headerTitle: {
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '5%',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  headerText: {
    fontSize: hp('2.6%'),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  closeImage: {
    height: hp('5%'),
    width: wp('4%'),
    resizeMode: 'contain',
    marginRight: '6%',
  },
  flatView: {
    height: hp('50.5%'),
    backgroundColor: 'transparent',
    paddingTop: '2%',
  },
  descView: {
    marginTop: '1%',
    marginBottom: '2.5%',
    marginLeft: '3%',
    fontWeight: 'bold',
  },
  departView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#F3F3F3',
    paddingVertical: '3%',
  },
  departView1: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  departfullView: {
    height: 'auto',
    width: wp('45%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  transportView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: 'transparent',
    paddingVertical: '3%',
  },
  transportSubView: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  detailsView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#F3F3F3',
    paddingVertical: '3%',
  },
  detailsView2: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  carView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    paddingVertical: '3%',
  },
  driverVehicle: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  driverVehicleText: {
    height: 'auto',
    width: wp('45%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  vehicleView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#F3F3F3',
    paddingVertical: '3%',
  },
  travelTimeView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    paddingVertical: '3%',
  },
  destinationView: {
    backgroundColor: 'lightgrey',
    height: 0.5,
    width: '96%',
    alignSelf: 'center',
  },
  destinationText: {
    marginTop: '3%',
    marginBottom: '3%',
    marginLeft: '3%',
    fontWeight: 'bold',
  },
  flatListDest: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#F3F3F3',
    paddingVertical: '3%',
  },
  flatListDesttext: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  flatListDestItem: {
    height: 'auto',
    width: wp('45%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  addressView: {
    flexDirection: 'row',
    width: wp('80%'),
    backgroundColor: '#FFFFFF',
    paddingVertical: '3%',
  },
  endDateView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    paddingVertical: '3%',
  },
  returnView1: {
    flexDirection: 'row',
    width: wp('85%'),
    paddingVertical: '3%',
  },
  returnTrans: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  transMode: {
    height: 'auto',
    width: wp('45%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  drivertextView: {
    flexDirection: 'row',
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    paddingVertical: '3%',
  },
  driverText: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    backgroundColor: 'transparent',
  },
  transDriver2: {
    height: 'auto',
    width: wp('45%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  travelView2: {
    flexDirection: 'row',
    width: wp('85%'),
    paddingVertical: '3%',
    backgroundColor: '#F3F3F3',
  },
  emptyComment: {
    backgroundColor: 'lightgrey',
    height: 0.6,
    width: '96%',
    alignSelf: 'center',
    marginBottom: '2%',
  },
  commentView: {
    backgroundColor: 'lightgrey',
    height: 0.5,
    width: '96%',
    alignSelf: 'center',
    marginTop: '2%',
  },
  commentView2: {
    height: 'auto',
    width: wp('39%'),
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '5%',
    marginBottom: '1%',
  },
  footerView: {
    height: hp('9.5%'),
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTopWidth: 0.3,
    borderTopColor: '#D6D6D6',
  },
  goView: {
    height: '52%',
    width: '20%',
    flexDirection: 'row',
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '4%',
    borderRadius: 6,
  },
  goText: {
    fontSize: hp('2%'),
    marginLeft: '4%',
    marginBottom: '3%',
    backgroundColor: 'transparent',
    color: '#FFFFFF',
  },
  arrowImage: {
    height: hp('3%'),
    width: wp('3.5%'),
    resizeMode: 'contain',
    marginLeft: '8%',
    backgroundColor: 'transparent',
  },
  closeView: {
    height: '52%',
    width: '20%',
    backgroundColor: '#6C757D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '4%',
    borderRadius: 6,
  },
  closeText: {
    fontSize: hp('2%'),
    color: '#FFFFFF',
  },
});
