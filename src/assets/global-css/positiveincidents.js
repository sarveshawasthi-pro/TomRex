import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#E0E0E0'
    },
    headerContainer: {
        height: '8%',
        width: '100%',
        backgroundColor: '#2196F3',
        justifyContent: 'center',
        alignItems: 'center'
    },
    viewPositiveInci: {
        height: '9%',
        justifyContent: 'center',
        paddingLeft: '4%',
        backgroundColor: '#FFFFFF'
    },
    textPositiveInci: {
        fontSize: hp('2.5%'),
        color: '#212121'
    },
    flatListContainer: {
        flex: 1,
        backgroundColor: 'transparent',
        marginHorizontal: '3%',
        paddingBottom: '2%'
    },
    contContainerFList: {
        flexGrow: 1,
        marginVertical: '2%'
    },
    flatListInnerView: {
        height: 'auto',
        backgroundColor: 'transparent',
        borderRadius: 5,
        marginTop: '2%',
        elevation: 1
    },
    linearGradient: {
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5
    },
    mainViewIncident: {
        flexDirection: 'row',
        backgroundColor: 'transparent',
        justifyContent: 'space-between',
        paddingHorizontal: '3%'
    },
    viewIncidentDateTime: {
        height: hp('8%'),
        width: wp('35%'),
        backgroundColor: 'transparent',
        justifyContent: 'space-around',
        paddingVertical: '1.5%'
    },
    textDateTime: {
        fontSize: hp('1.9%'),
        color: '#FFFFFF'
    },
    viewReportStaff: {
        height: hp('8%'),
        width: wp('33%'),
        backgroundColor: 'transparent',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingLeft: '3%'
    },
    textReportStaff: {
        fontSize: hp('1.9%'),
        color: '#FFFFFF'
    },
    viewIncidentDesc: {
        height: 'auto',
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        paddingHorizontal: '3%',
        paddingVertical: '4%',
        borderBottomLeftRadius: 5,
        borderBottomRightRadius: 5
    },
    textIncidentDesc: {
        fontSize: hp('2.1%')
    }
})