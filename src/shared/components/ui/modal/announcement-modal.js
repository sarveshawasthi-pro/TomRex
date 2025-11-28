
import React from 'react';
import { View, Text, FlatList, Image, Modal, TouchableOpacity, TouchableWithoutFeedback ,useWindowDimensions} from 'react-native';
import FormatDateTime from '../../functional/date-time-formatter'
import { styles } from '../../../../assets/global-css/modal-css/modal';
import HTML from "react-native-render-html";

const AnnouncementModal = ({ showModal, onClose, AnnouncementData, navigation }) => {
    let Announcements = [];
    Announcements.push(AnnouncementData)

   const navigateTo = (navigation) => {
        onClose()
        navigation.navigate('Announcements')
    }

    return (
        <Modal visible={showModal}
            transparent={true}>
            <View style={styles.modalMainContainer}>
                <View style={styles.modalInnerContainer}>
                    <View style={styles.viewModalTitle}>
                        <Text style={styles.textModalTitle}>
                            Announcement Details
                                </Text>
                        <TouchableOpacity onPress={() => onClose()}>
                            <Image source={require('../../../../assets/images/close.png')} style={styles.crossIcon} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.viewFlatList}>
                        <FlatList data={Announcements}
                            contentContainerStyle={styles.flatListContainer}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item, index }) => {
                                return (<View>
                                    <View style={[styles.mainViewRowDetail, { backgroundColor: '#F3F3F3' }]}>
                                        <View style={styles.viewRowTitle}>
                                            <Text>
                                                Headline:
                                                    </Text>
                                        </View>
                                        <View style={styles.viewRowDescrption}>
                                            <Text>
                                                {item.Headline}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={[styles.mainViewRowDetail, { backgroundColor: '#fff' }]}>
                                        <View style={styles.viewRowTitle}>
                                            <Text>
                                                Expiration Date:
                                                    </Text>
                                        </View>
                                        <View style={styles.viewRowDescrption}>
                                            <Text>
                                                <FormatDateTime date={item.ExpirationDate} format={"MM/DD/YYYY"} />
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={{alignItems:'flex-start',marginHorizontal:'5%',paddingVertical:'1%'}}>
                                        <Text style={{ fontWeight: 'bold' }}>
                                            Announcement:
                                         </Text>
                                          <HTML source={{ html:  item.Announcement}} contentWidth={100} />
                                        {/* <Text style={{ marginTop: '1%' }}>
                                                {item.Announcement.replace(/<(?:.|\n)*?>/gm, '')}
                                            </Text> */}
                                    </View>
                                    {/* <View style={[styles.mainViewRowDetail, { backgroundColor: '#F3F3F3' }]}>
                                        <View style={[styles.viewRowTitle, { justifyContent: "flex-start" }]}>
                                            <Text>
                                                Announcement:
                                            </Text>
                                        </View>
                                        <View style={styles.viewRowDescrption}>
                                            <Text>
                                                {item.Announcement.replace(/<(?:.|\n)*?>/gm, '')}
                                            </Text>
                                        </View>
                                    </View> */}
                                </View>)
                            }}>
                        </FlatList>
                    </View>
                    <View style={styles.viewModalBottom}>
                        <TouchableOpacity style={styles.touchableGoBtn}
                            onPress={() => navigateTo(navigation)}>
                            <Text style={styles.textGoBtn}>
                                Go
                                    </Text>
                            <Image source={require('../../../../assets/images/right-arrow.png')} style={styles.goArrowIcon} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.touchableCloseBtn} onPress={() => onClose()}>
                            <Text style={styles.textCloseBtn}>
                                Close
                                </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

export default AnnouncementModal;