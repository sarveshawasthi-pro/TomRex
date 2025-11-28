import { StyleSheet, Platform } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    MainContainerStyle: {
        flex: 1,
        backgroundColor: '#E0E0E0'
    },

    innerContainer: {
        flex: 1,
        marginTop: '15%',
        marginHorizontal: '3%',
    },
    accountsView: {
        backgroundColor: '#FFFFFF',
        paddingLeft: wp('3%'),
        justifyContent: 'center',
        height: hp('7%')
    },
    accountsText: {
        color: '#212121',
        fontSize: hp('2.7%')
    },
    viewSerachBar: {
        height: hp('9%'),
        backgroundColor: '#FFFFFF',
        justifyContent: 'flex-start',
    },
    titleTransactionDateView: {
        width: wp('22%'),
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center'
    },
    serachBarStyle: {
        //width: wp('65%'),
        backgroundColor: '#FFFFFF',
        borderColor: 'gray',
        borderBottomWidth: 2,
        borderBottomColor: 'lightgray',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.02,
        shadowRadius: 4.65,
        elevation: 6,
    },
    listHeaderStyle: {
        flexDirection: 'row',
        backgroundColor: '#4F656C',
        height: hp('7%'),
        width: wp('95%'),
    },
    selectTextContainer: {
        flex: 1,
        width: wp('22%'),
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center'
    },
    titleCommentsView: {
        alignItems: 'center',
        width: wp('19%'),
        backgroundColor: 'transparent',
        marginTop: hp('1.5%'),
        paddingLeft: wp('0.2%'),
        justifyContent: 'flex-start'
    },
    titleDetailsView: {
        alignItems: 'center',
        width: wp('14%'),
        backgroundColor: 'transparent',
        marginTop: hp('1.5%'),
        justifyContent: 'flex-start'
    },
    selectTextStyle: {
        color: '#FFFFFF',
        fontSize: hp('1.7%'),
        textAlign: 'center'
    },
    flatListContainer: {
        backgroundColor: '#FFFFFF',

        height: hp('48%')
    },
    listItemContainer: {
        // flexDirection: 'row',
        // // height: hp('7%'),
        // // width: wp('95%'),
        // alignItems: 'center',
        // justifyContent: 'center',
        paddingHorizontal: wp('1%'),
        borderBottomColor: 'lightgray',
        borderBottomWidth: 0.5
    },
    column2ContainerView: {
        backgroundColor: '#FFFFFF',
        width: wp('45%'),
        alignItems: 'center',
    },
    column3ContainerStyle: {
        backgroundColor: 'red',
        width: wp('22%'),
        alignItems: 'center',
        alignItems: 'flex-end',
        paddingRight: wp('15%')
    },
    listItemText: {
        fontSize: hp('1.7%'),
        textAlign: 'center'
    },
    separatorView: {
        height: 1,
        backgroundColor: 'lightgray'
    },
    textContainerViewDark:
    {
        flexDirection: 'row',
        width: wp('90%'),
        backgroundColor: '#FFFFFF',
        paddingVertical: hp('1%'),
        justifyContent: 'center'
    },
    textContainerViewLight:
    {
        flexDirection: 'row',
        width: wp('90%'),
        backgroundColor: '#FFFFFF',
        paddingVertical: hp('1%'),
        justifyContent: 'center'
    },

    TitleTransType: {
        backgroundColor: 'transparent',
        width: wp('40%'),
        alignItems: 'flex-start'
    },
    popUpTitleText: {
        color: '#FFF',
        fontSize: hp('2.5'),
        padding: '3%'
    },
    popUpTitleView: {
        backgroundColor: '#2196F3',
        height: hp('7%'),
        width: wp('90%')
    },
    popUpSubContainer: {
        backgroundColor: "#FFFFFF",
        height: hp('50%'),
        width: wp('90%')
    },
    popUpMainContainer: {
        backgroundColor: "#000000aa",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    transTypeDetailView: {
        backgroundColor: 'transparent',
        width: wp('40%'),
        alignItems: 'flex-start'
    },
    bottomSubContainer: {
        backgroundColor: '#FFFFFF',
        height: 'auto'
    },
    keyboardScrollStyle: {

        marginVertical: Platform.OS ? "1.5%" : '2.5%'
    },
    bottomSubcontainerStyle: {
        backgroundColor: '#fff',
        flex: 1,
        // height: Platform.OS ?hp('60%') :hp('100%')
    },
    flatListContainerView: {
        backgroundColor: 'transparent',
    },
    flatListItemTransDate: {
        flex: 1,
        alignItems: 'center',
        width: wp('22%'),
        alignItems: 'center',
        justifyContent: 'center'
    },
    detailIconView: {
        width: wp('17%'),
        alignItems: 'center',
        justifyContent: 'center'
    },
    detailIconStyle: {
        height: hp('1.8%'),
        width: wp('3.5%'),
        resizeMode: 'contain'
    },
    flatListItemComments: {
        width: wp('17%'),
        alignItems: 'center',
        justifyContent: 'center'
    },
    closeButtonText: {
        color: '#FFFFFF'
    },
    closeButtonTouchableStyle: {
        height: hp('5%'),
        width: wp('15%'),
        backgroundColor: '#6C757D',
        marginRight: wp('2%'),
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5
    },
    closeButtonContainerView: {
        height: hp('10%'),
        backgroundColor: '#FFFFFF',
        alignItems: 'flex-end',
        justifyContent: 'center'
    },
    bottomSeparator: {
        height: 1,
        backgroundColor: 'lightgray',
    },
    modalTextStyle: {
        fontSize: hp('1.8')
    }
})

