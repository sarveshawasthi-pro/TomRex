import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#E0E0E0',
        marginTop: '2%'
    },
    innerMainContainer: {
        height: '100%',
        width: '100%',
        backgroundColor: 'transparent'
    },
    cardInnerMainView: {
        height: hp('40%'),
        width: '94%',
        backgroundColor: '#FFFFFF',
        marginHorizontal: '3%',
        marginVertical: '1%',
        paddingBottom: '0.8%',
        borderRadius: 5,
        elevation: 2
    },
    linearGradient: {
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5
    },
    cardTitleMainView: {
        height: hp('8%'),
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    viewCardIcon: {
        width: '18%',
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardIconStyle: {
        height: hp('6%'),
        width: wp('7%'),
        resizeMode: 'contain'
    },
    viewCardTitle: {
        height: '82%',
        width: '64%',
        backgroundColor: 'transparent',
        alignItems: 'flex-start',
        alignSelf: 'center',
        justifyContent: 'center'
    },
    textCardTitle: {
        fontSize: hp('2%'),
        color: '#FFFFFF',
        marginTop: '2%'
    },
    textCardDescrp: {
        fontSize: hp('1.7%'),
        color: '#FFFFFF'
    },
    TouchablecardArrowIcon: {
        width: '18%',
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardArrowIcon: {
        height: hp('6%'),
        width: wp('5%'),
        resizeMode: 'contain'
    },
    viewFlatList: {
        height: hp('32%'),
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'transparent',
        paddingBottom: '0.8%',
        paddingHorizontal: '3%',
        borderBottomLeftRadius: 5,
        borderBottomRightRadius: 5
    },
    itemSeparatFlatList: {
        backgroundColor: 'lightgrey',
        height: 0.5,
        width: '96%',
        alignSelf: 'center'
    },
    innerFlatListView: {
        width: '100%'
    },
    taskRowMainView: {
        height: 'auto',
        width: '98%',
        flexDirection: 'row',
        backgroundColor: 'transparent',
        alignItems: 'center',
        paddingVertical: '2%'
    },
    viewHeadline: {
        height: 'auto',
        width: '80%',
        backgroundColor: 'transparent',
        justifyContent: 'center',
    },
    textHeadLine: {
        fontSize: hp('1.9%'),
        paddingLeft: '4%',
        color:'black'
    },
    textHeadLineAgendaApprved: {
        fontSize: hp('1.9%'),
        paddingLeft: '4%',
        color:'grey'
    },
    viewInfoIcon: {
        height: 'auto',
        width: '20%',
        alignItems: 'center',
        justifyContent: 'center'
    },
    touchableInfoIcon: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    infoIcon: {
        height: hp('5%'),
        width: wp('4.5%'),
        resizeMode: 'contain',
        marginTop: '3%'
    },
    viewNoCardDetails: {
        width: '88%',
        justifyContent: 'flex-start',
        marginTop: '4%',
        marginLeft: '2%'
    },
    taskRowAccountMainView: {              //home-accounts
        height: 'auto',
        width: '98%',
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: '3%'
    },
    viewAccountDesc: {
        height: 'auto',
        width: '50%',
        justifyContent: 'center'
    },
    viewAccountBal: {
        height: 'auto',
        width: '50%',
        backgroundColor: 'transparent',
        alignItems: 'flex-end',
        justifyContent: 'center'
    },
    textAccountBal: {
        fontSize: hp('1.9%'),
        paddingRight: '10%'
    },
    viewRecentActCardTitle: {                     //home-recent-activity
        height: '82%',
        width: '82%',
        alignItems: 'flex-start',
        alignSelf: 'center',
        justifyContent: 'center'
    },
    viewActivityDate: {
        height: 'auto',
        width: '70%',
        justifyContent: 'center'
    }
})

