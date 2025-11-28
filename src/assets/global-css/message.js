import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    headerContainer: {
        height: hp('8%'),
        width: '100%',
        backgroundColor: '#2196F3',
        justifyContent: 'center',
        alignItems: 'center'
    },
    mainViewFriendName: {
        height: hp('10%'),
        width: '100%',
        backgroundColor: '#F7F7F7',
        justifyContent: 'center'
    },
    viewAvatar: {
        width: wp('100%'),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    avatar: {
        marginLeft: '5%',
        marginRight: '2.5%'
    },
    viewFriendName: {
        height: hp('8%'),
        width: '79%',
        paddingRight: wp('2%'),
        justifyContent: 'center',
        backgroundColor: 'transparent'
    },
    textFriendName: {
        fontSize: hp('2.2%')
    },
    scrollView: {
        backgroundColor: '#FFFFFF'
    },
    noMessageContainer: {
        flex: 1,
        backgroundColor: 'transparent',
        justifyContent: 'center',
    },
    viewMessageIcon: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent'
    },
    messageIcon: {
        height: hp('15%'),
        width: wp('50%'),
        resizeMode: 'contain',
    },
    noMessage: {
        color: '#A1A1A1'
    },
    mainViewMessage: {
        backgroundColor: 'transparent',
        marginTop: '0.7%'
    },
    viewReceiverMessage: {
        width: '85%',
        backgroundColor: 'transparent',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingLeft: '5%'
    },
    textReceiverMessage: {
        fontSize: hp('1.9%'),
        backgroundColor: '#EEEEEE',
        overflow: 'hidden',
        paddingHorizontal: '4%',
        paddingVertical: '3.4%',
        borderRadius: 10
    },
    viewMessageDateTime: {
        height: hp('3%'),
        flexDirection: 'row',
        backgroundColor: 'transparent',
        textAlign: 'center',
    },
    textMessageDate: {
        paddingLeft: '10%',
        color: '#BDBDBD',
        fontSize: hp('1.75%'),
    },
    textMessageTime: {
        paddingLeft: '1.5%',
        color: '#BDBDBD',
        fontSize: hp('1.75%')
    },
    viewSenderMessage: {
        width: '85%',
        backgroundColor: 'transparent',
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingRight: '5%',
        marginLeft: '15%',
    },
    textSenderMessage: {
        fontSize: hp('1.9%'),
        backgroundColor: '#2196F3',
        paddingHorizontal: '4%',
        paddingVertical: '3.4%',
        borderRadius: 10,
        overflow: 'hidden',
        color: '#FFFFFF'
    },
    viewSenderMessageDateTime: {
        height: hp('3%'),
        flexDirection: 'row',
        justifyContent: 'flex-end',
        backgroundColor: 'transparent',
    },
    textSenderMessageDate: {
        paddingRight: '1.5%',
        color: '#BDBDBD',
        fontSize: hp('1.75%')
    },
    textSenderMessageTime: {
        paddingRight: '5%',
        color: '#BDBDBD',
        fontSize: hp('1.75%')
    },
    viewActiveStatus: {
        flexDirection: 'row',
        width: '100%',
        padding: '1.5%',
        
    },
    textActiveMessage: {
        backgroundColor: '#EEEEEE',
        fontSize: hp('2.1%'),
        alignSelf: 'center',
        // maxHeight:hp('13%'),
        width: '82%',
        paddingTop: '3%',
        paddingBottom:'2%',
        textAlign:'left',  
        paddingHorizontal:'5%',
        // paddingRight: '3%',
        // paddingLeft: '4%',
        borderRadius: 10,
        marginLeft: '2%'
    },
    touchableSendMessage: {
        width: '14%',
        alignItems: 'center',
        justifyContent:'flex-end',
        backgroundColor: 'transparent'
    },
    sendMessageIcon: {
        height: hp('5.8%'),
        width: wp('5.8%'),
        resizeMode: 'contain',
        backgroundColor: 'transparent'
    },
    viewInActive: {
        backgroundColor: '#EEEEEE',
        justifyContent: 'center',
        width: '82%',
        paddingVertical: "2%",
        paddingLeft: '4%',
        borderRadius: 5,
        marginLeft: '3%',
    },
    textInActive: {
        color: '#A1A1A1'
    },

    messageHeading: {
        height: hp('9%'),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F7F7F7'
    },
    textMessageHeading: {
        fontSize: hp('2%'),
        paddingLeft: '6%'
    },
    messageHeadIcon: {
        height: hp('5%'),
        width: wp('7%'),
        resizeMode: 'contain',
        marginRight: '5%'
    },
    viewUserProfile: {
        height: hp('8%'),
        width: wp('100%'),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    profileAvatar: {
        marginLeft: '5%',
        marginRight: '2.5%'
    },
    viewGroupName: {
        height: hp('8%'),
        width: '77%',
        paddingRight: wp('2%'),
        justifyContent: 'center',
        borderBottomWidth: 0.8,
        borderBottomColor: '#BDBDBD'
    },
    textActiveGroupName: {
        fontSize: hp('2.2%'),
        paddingLeft: '2%',
        color: '#2196F3',
    },
    textInActiveGroupName: {
        fontSize: hp('2.2%'),
        paddingLeft: '2%',
        color: '#1E1E1E'
    }
})

