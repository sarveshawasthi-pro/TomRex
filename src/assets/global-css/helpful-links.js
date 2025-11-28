import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        // backgroundColor: "#e0e0e0",
        // alignItems: "center"
    },
    viewHeader: {
        height: hp('8%'),
        width: '100%',
        backgroundColor: '#2196F3',
        justifyContent: 'center',
        alignItems: 'center'
    },
    innerMainContainer: {
        flex: 1,
        marginTop: '4%'
    },
    mainViewSearchBox: {
        backgroundColor: '#fff',
        width: '92%',
        marginTop: '5%'
    },
    viewHelpfulLink: {
        paddingLeft: '6%',
        justifyContent: 'center',
        height: hp('6%')
    },
    textHelpfulLink: {
        color: '#212121',
        fontSize: hp('2.7%')
    },
    viewSearchBar: {
        height: hp('11%'),
        width: '100%',
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center'
    },
    searchBar: {
        height: hp('6%'),
        width: '88%',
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
    searchIconSty: {
        height: hp('2.1%')
    },
    viewFlatList: {
        backgroundColor: '#fff',
    },
    innerContainer: {
        // marginTop: '5%',
        paddingVertical:'1%',
         width: '92%',
        height: hp('66%'),
     //   backgroundColor: '#FFFFFF'
    },
    innerContainerAccDetail:{
       marginTop: '5%',
       width: '92%',
        height: hp('68%'),
        backgroundColor: '#FFFFFF'
    },
    viewCardTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        margin: "2%"
    },
    textCardTitle: {
        width: '50%'
    },
    textCardTtl: {
        width: '46%'
    },
    infoTransDetail: {
        height: hp('3%'),
        width: wp('3.5%'),
        resizeMode: 'contain',
        marginLeft: '3%'
    },
    openURLSty: {
        color: "#78B8FC",
        width: '100%',
        fontWeight: 'bold'
    },
    emptyDataView: {
        width: '100%',
        height: Platform.OS ? hp('58%') : hp('100%'),
        alignItems: 'center',
        justifyContent: 'center'
    },
    listItemText: {
        fontSize: hp('2%'),
        paddingVertical: hp('2%')
    }

})

