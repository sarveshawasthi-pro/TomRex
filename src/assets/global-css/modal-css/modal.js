import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    modalMainContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalInnerContainer: {
        height: hp('70%'),
        width: wp('85%'),
        backgroundColor: '#FFFFFF',
        borderRadius: 5
    },
    viewModalTitle: {
        height: hp('10%'),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: '5%',
        backgroundColor: '#2196F3',
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5
    },
    textModalTitle: {
        fontSize: hp('2.6%'),
        fontWeight: "bold",
        color: '#FFFFFF'
    },
    crossIcon: {
        height: hp('5%'),
        width: wp('4%'),
        resizeMode: 'contain',
        marginRight: '6%'
    },
    viewFlatList: {
        height: hp('50.5%'),
        backgroundColor: 'transparent',
        paddingTop: '2%'
    },
    flatListContainer: {
        flexGrow: 1
    },
    mainViewRowDetail: {
        flexDirection: 'row',
        width: wp('85%'),
        paddingVertical: '3%'
    },
    viewRowTitle: {
        height: 'auto',
        width: wp('39%'),
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingLeft: '5%'
    },
    viewRowDescrption: {
        height: 'auto',
        width: wp('45%'),
        alignItems: 'flex-start',
        justifyContent: 'center'
    },
    viewModalBottom: {
        height: hp('9.5%'),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        borderTopWidth: 0.3,
        borderTopColor: '#D6D6D6'
    },
    touchableGoBtn: {
        height: '52%',
        width: '20%',
        flexDirection: 'row',
        backgroundColor: '#2196F3',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: '4%',
        borderRadius: 6
    },
    textGoBtn: {
        fontSize: hp('2%'),
        marginLeft: '4%',
        marginBottom: '3%',
        color: '#FFFFFF'
    },
    goArrowIcon: {
        height: hp('3%'),
        width: wp('3.5%'),
        resizeMode: 'contain',
        marginLeft: '8%'
    },
    touchableCloseBtn: {
        height: '52%',
        width: '20%',
        backgroundColor: '#6C757D',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: '4%',
        borderRadius: 6
    },
    textCloseBtn: {
        fontSize: hp('2%'),
        color: '#FFFFFF'
    }

})

