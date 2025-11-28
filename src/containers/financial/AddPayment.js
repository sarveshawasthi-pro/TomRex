import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Image,
  Modal,
  TouchableOpacity,
  Alert,
  TouchableWithoutFeedback,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import {apiService} from '../../services/api.service';

import {AppStorage} from '../../services/async-storage';
import {WebView} from 'react-native-webview';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {styles} from '../../assets/global-css/add-agenda';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import ApiLoader from '../../shared/components/ui/api-loader';
const AddPayment = ({showModal, onClose, updateState, stateList}) => {
  const [enrollmentDetails, setEnrollmentDetails] = useState([]);
  const [paymentAmountTotal, setPaymentAmount] = useState(0);
  const [paymentAmountDetail, setpaymentAmountDetail] = useState([]);
  const [paymentMethods, setpaymentMethods] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdownModal, setDropDownModal] = useState(false);
  const [selectedPaymentMethod, setSelectPaymentMethod] = useState('');
  const [showAddPaymentModal, setAddPaymentModal] = useState(false);
  const [dropdownList, setDropDownList] = useState([]);
  const [showAddCard, setShowAddCard] = useState(false);
  const [totalbalnce, setTotalBalance] = useState(0);
  const [enrollementBalance, setEnrollmentBalance] = useState([]);
  const [customerVaultId, setcustomerVaultId] = useState(0);
  const [transactiondetail, setTransactionDetail] = useState([]);
  const [paymentResponse, setPaymentResponse] = useState([]);
  const [clientId, setclientId] = useState(0);
  const [paymentAmounts, setPaymentAmounts] = useState([]);
  const [amountRecived, setAmountReceived] = useState(false);
  const runFirst = `var myVar; 
function myFunction() {

   myVar = setTimeout(showPage, 3000);
 }


 document.addEventListener('DOMContentLoaded', myFunction());

document.addEventListener("message", message => {

  try {
    const globalCodes = JSON.parse(message.data);
    const stateDropdownElement = document.getElementById("state");
    
    for(const code of globalCodes.globalcode) {
      const option = document.createElement('option');
      option.innerText = code.Description;
      option.value = code.Id;
      stateDropdownElement.appendChild(option);
    }
  } catch(error) {
    
  }
});

window.addEventListener("message", message => {

     try {
       const globalCodes = JSON.parse(message.data);
       const stateDropdownElement = document.getElementById("state");
       
       for(const code of globalCodes.globalcode) {
         const option = document.createElement('option');
         option.innerText = code.Description;
         option.value = code.Id;
         stateDropdownElement.appendChild(option);
       }
     } catch(error) {
      
     }
   });
   

 function showPage() {
   document.getElementById("loader").style.display = "none";
  


   CollectJS.configure({
     'callback': function (response) {
      Validate(response)
      window.ReactNativeWebView.postMessage(JSON.stringify({fname:document.getElementById("fname").value,
      lname:document.getElementById("lname").value,
      address:document.getElementById("address").value,
      city:document.getElementById("city").value,
      state:document.getElementById("state").value,
      zip:document.getElementById("zip").value,
    
     token:response.token,
      ccn:response.card.number,
      expiry:response.card.exp,
      cardType:response.card.type,
      
      
     }));
     
     },
     variant: 'inline',
     googleFont: 'Abel',

     validCss: {
       color: '#000000'
     },

     customCss: {
       'border-color': '#ffffff',
       'border-style': 'solid',
       'height':'100%',
     },
     focusCss: {
        'border-color': '#2196F3',
       'border-style': 'solid',
       'border-width': '2px'
     },
     fields: {
       cvv: {
         placeholder: 'CVV',          
       },
       ccnumber: {
           placeholder: 'Credit Card'
        
       },
       ccexp: {
           placeholder: 'MM / YY'
       }
     },
     validationCallback : function(field, status, message) {
       if (status) {
           var message = field + " is now OK: " + message;
           document.getElementById("error").innerHTML = '';
       } else {
         var message = field + " is now Invalid: " + message;
           document.getElementById("error").innerHTML = message;
       }
     
   },

   });
   document.getElementById("myDiv").style.display = "block";
 }
 document.addEventListener('DOMContentLoaded',myFunction());
 function Validate(response) {
 
   let firstname = document.getElementById("fname").value;
   let lname=document.getElementById("lname").value;
   let address=document.getElementById("address").value;
   let city=document.getElementById("city").value;
  let state=document.getElementById("state").value;
   let zip=document.getElementById("zip").value;
  
   let text;
   if (firstname==='') {
     text = "Please enter firstname";
   } else if (lname===''){
     text = "Please enter lastname";
   }
   else if(address===''){
     text = "Please enter address";
   }
   else if(city===''){
     text = "Please enter city";
   }
   else if(state===''){
     text = "Please enter state";
   }
   else if(zip===''){
     text = "Please enter zip code";
   }
   else if(zip===''){
     text = "Please enter zip code";
   }

   else {
      text=''
   }
 

   document.getElementById("error").innerHTML = text;
 }

     CollectJS.configure({
       'callback': function (response) {
        Validate(response)
        window.ReactNativeWebView.postMessage(JSON.stringify({fname:document.getElementById("fname").value,
        lname:document.getElementById("lname").value,
        address:document.getElementById("address").value,
        city:document.getElementById("city").value,
        state:document.getElementById("state").value,
        zip:document.getElementById("zip").value,
      
       token:response.token,
        ccn:response.card.number,
        expiry:response.card.exp,
        cardType:response.card.type,
        
        
       }));
       
       },
       variant: 'inline',
       googleFont: 'Abel',
  
       validCss: {
         color: '#000000'
       },

       customCss: {
         'border-color': '#ffffff',
         'border-style': 'solid',
         'height':'100%',
       },
       focusCss: {
          'border-color': '#2196F3',
         'border-style': 'solid',
         'border-width': '2px'
       },
       fields: {
         cvv: {
           placeholder: 'CVV',          
         },
         ccnumber: {
             placeholder: 'Credit Card'
          
         },
         ccexp: {
             placeholder: 'MM / YY'
         }
       },
       validationCallback : function(field, status, message) {
         if (status) {
             var message = field + " is now OK: " + message;
             document.getElementById("error").innerHTML = '';
         } else {
           var message = field + " is now Invalid: " + message;
             document.getElementById("error").innerHTML = message;
         }
       
     },

     });`;

  const htmlContent = `<head>
     <meta name="viewport" content="width= 320,initial-scale=0.7,minimum-scale=1.0,maximum-scale=1.0" />
   
     <!-- COLLECT.JS INLINE -->
     <script src="https://centavo.transactiongateway.com/token/Collect.js"
      data-tokenization-key="5mN8N7-jhr55W-N22pxX-uAW2s9"></script>
         <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
         <style>
         html {
             font-family: 'Abel';
         }
       
         .buttonload {
           background-color: #FFFFFF; /* Green background */
           border: none; /* Remove borders */
           color: black; /* White text */
           
           font-size: 16px; /* Set a font-size */
           margin: auto;
          position: absolute;
          left:50%;
          top:40%;
          transform: translate(-50%, -50%);
         width: 60%;
        padding: 10px;
   
         }
         #loader {
           width: 100%;
           height: 100%;
          
         }
         
         @-webkit-keyframes spin {
           0% { -webkit-transform: rotate(0deg); }
           100% { -webkit-transform: rotate(360deg); }
         }
         
         @keyframes spin {
           0% { transform: rotate(0deg); }
           100% { transform: rotate(360deg); }
         }
         
         /* Add animation to "page content" */
         .animate-bottom {
           position: relative;
           -webkit-animation-name: animatebottom;
           -webkit-animation-duration: 1s;
           animation-name: animatebottom;
           animation-duration: 1s
         }
         
         @-webkit-keyframes animatebottom {
           from { bottom:-100px; opacity:0 } 
           to { bottom:0px; opacity:1 }
         }
         
         @keyframes animatebottom { 
           from{ bottom:-100px; opacity:0 } 
           to{ bottom:0; opacity:1 }
         }
         
         #myDiv {
           display: none;
           text-align: center;
           margin:10px
         }
         
         .pageTitle {
             text-align: center;
             margin-top: 20px;
             font-size: 40px;
             font-family: "Domine" !important;
         }
         
         .form-group {
             width: 290px;
         }
         
         .formInner {
             font-family: 'Abel' !important;
             width: 500px;
             max-width: 190%;
             display: flex;
             flex-wrap: wrap;
             justify-content: space-between;
             margin: 20px auto;
            
         }
         #state{
            width:100%;
            height:20px;
            margin-bottom: 10px;
        
          
            
         }
         #payButton {
             width: 100px;
             display: block;
             margin: 20px auto;
             height: 30px !important;
             font-size: 15px;
             background-color: #2196F3;
             border-color: #1CC48B;
             box-shadow: 0 3px 10px #bbbbbb;
             border-radius:5px;
             color: white;
         },
     
         
         #payButton:hover {
             background-color: #2196F3;
             border-color: #19C687;
             box-shadow: 0 3px 4px #bbbbbb;
         }
         
         #payButton:active {
             opacity: 0.7;
         }
         
         .checkboxLabel {
             margin: 0 0 0 7px;
         }
         .address{
           border-radius: 2px;
         
           width: 100%;
           margin-bottom: 14px;
           box-shadow: 0 2px 8px #dddddd;
           font-size: 16px;
           transition: 200ms;
           height:auto;
         }
         .address input:focus {
           border: 2px solid #2196F3;
           outline: none !important;
       }
       .address:hover {
         box-shadow: 0 2px 4px #dddddd;
     }
     .address input {
       border: 3px solid #FFFFFF;
       width: 100%;
       border-radius: 2px;
       padding: 4px 8px;
       height:10%
       background-color:pink;
   }
         .payment-field {
           border-radius: 2px;
           width: 48%;
           margin-bottom: 14px;
           box-shadow: 0 2px 8px #dddddd;
           font-size: 16px;
           transition: 200ms;
           height:auto;
         }
         
         .payment-field input:focus  {
           border: 2px solid #2196F3;
           outline: none !important;
       }
         
         .payment-field:hover {
             box-shadow: 0 2px 4px #dddddd;
         }
         
         .payment-field input{
           border: 3px solid #FFFFFF;
           width: 100%;
           border-radius: 2px;
           padding: 4px 8px;
           height:10%
           background-color:pink;
       }
         
         #payment-fields {
             display: flex;
             flex-wrap: wrap;
             justify-content: space-between;
            
         }
         
         #ccnumber {
             width: 100%;
             font-size: 30px;           
         }
         
       
         #cvv {
             font-size: 30px;
         }
         
         #paymentTokenInfo {
             width: 600px;
             display: block;
             margin: 30px auto;
         }
         
         .separator {
             margin-top: 30px;
             width: 100%;
         }
   
       h{
           color:red
         }
         
         @media only screen and (max-width: 320px) {
             .pageTitle {
                 font-size: 30px;
             }
         
             .theForm {
                 width: 300px;
                 max-width: 90%;
                 margin: auto;
             }
         
             .form-group {
                 width: 100%;
             }
         }
         </style>
   </head>
   <body onload="myFunction()" style="margin:0;">
   
   <div id="loader">
   <button class="buttonload" style="font-size:20px"</style>
   <i class="fa fa-spinner fa-spin" style="font-size:22px"></i> Please wait...
   </button>
   </div>
   
   <div style="display:none;" id="myDiv" >
   
   <form class="theForm" action="">
       
   <div class="formInner">
     <div class="payment-field">
         <input type="text" name="fname" id="fname" placeholder="First Name"  autofocus>
     </div>
     <div class="payment-field">
         <input type="text" name="lname" id="lname" placeholder="Last Name" >
     </div>
   
     
   <div class="address">
   <input type="text" name="address" id="address" placeholder="Address" >
   </div>
   <div class="address">
   <input type="text" name="city" id="city" placeholder="City" >
   </div>
   
   <select class="option" id="state">
   <option value="alaska">Select state </option>
 
   </select>
   
   <div class="address">
   <input type="text" name="zip" id="zip" placeholder="ZIP Code" >
   </div>
   
     <div id="payment-fields">
          <div class="payment-field" id="ccnumber"></div>
         <div class="payment-field" id="ccexp"></div>
         <div class="payment-field" id="cvv"></div>
     </div>
     <h id="error"></h>
   
   </div>
   
   <button type="submit"  onclick=""  id="payButton" class="btn btn-primary btn-block">
   Submit
   </button>
   </form>
   </div>
   
   </body>`;

  const getStates = () => {
    const data = {
      CategoryName: 'state',
      RecordDeleted: 'N',
    };
    apiService.post('GETGLOBALCODES', data).then(
      (response) => {
        console.log('global code response', response);
        if (response.data.Success) {
          let globalcode = [];
          webviewRef.current.postMessage(
            JSON.stringify({globalcode: response.data.GlobalCode}),
          );
        }
      },
      (error) => {
        if (error) {
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => navigation.navigate('Login'),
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

  useEffect(async () => {
    getStates();
  }, []);

  const onMessage = (data) => {
    // setLoading(true);

    console.log('response', data.nativeEvent.data);
    const cardDetails = JSON.parse(data.nativeEvent.data);
    console.log('html response', cardDetails);
    const expiry = cardDetails.expiry;

    const Expyear = String(expiry).slice(-2);
    const ExpMonth = String(String(expiry).slice(0, 2));

    const last4Str = String(cardDetails.ccn).slice(-4);
    const cardNumb = Number(last4Str);

    const params = {
      ClientId: clientId,
      cardnumber: cardNumb,
      cardtype: cardDetails.cardType,
      ccexpmonth: ExpMonth,
      ccexpyear: Expyear,
      payment_token: cardDetails.token,
      first_name: cardDetails.fname,
      last_name: cardDetails.lname,
      address: cardDetails.address,
      city: cardDetails.city,
      state: cardDetails.state,
      zip: cardDetails.zip,
    };
    console.log('params', params);
    // if (
    //   cardDetails.token === '' ||
    //   cardDetails.fname === '' ||
    //   cardDetails.lname === '' ||
    //   cardDetails.address === '' ||
    //   cardDetails.city === '' ||
    //   cardDetails.state === '' ||
    //   cardDetails.zip === ''
    // ) {
    //   // alert("Please fill all details")
    //   setLoading(false);
    // } else {
    //   setLoading(true);
    //   console.log('params', params);
    //   apiService.post('ADDPAYMENTMETHOD', params).then(
    //     (response) => {
    //       console.log('payment response', response.data);
    //       if (response?.data?.Success) {
    //         setLoading(false);
    //         Alert.alert('Alert!', response?.data?.Message, [
    //           {
    //             text: 'Cancel',
    //             onPress: () => null,
    //             style: 'cancel',
    //           },
    //           {
    //             text: 'Ok',
    //             onPress: () => onSubmit(),
    //           },
    //         ]);
    //       } else {
    //         setLoading(false);
    //         alert(response?.data?.Message);
    //       }
    //     },
    //     (error) => {
    //       setLoading(false);
    //       if (error) {
    //         Alert.alert('Warning!', error, [
    //           {
    //             text: 'OK',
    //           },
    //         ]);
    //       }
    //     },
    //   );
    // }
  };
  const webviewRef = useRef();

  return (
    <SafeAreaView style={{flex: 1}}>
      <WebView
        ref={webviewRef}
        injectedJavaScript={runFirst}
        source={{html: htmlContent}}
        javasScriptEnabled={true}
        originWhitelist={['*']}
        automaticallyAdjustContentInsets
        javaScriptEnabledAndroid={true}
        onMessage={onMessage}
        scrollEnabled={true}
        scalesPageToFit={false}
      />
    </SafeAreaView>
    //    <TouchableWithoutFeedback>
    //   <Modal statusBarTranslucent={true} visible={showModal} transparent={true}>
    //     <View style={styles.mainContainer}>
    //       <View
    //         style={{
    //           height: hp('70%'),
    //           width: wp('85%'),
    //           backgroundColor: '#FFFFFF',
    //           borderRadius: 5,
    //         }}>
    //         <View style={styles.modalTitleContainer}>
    //           <Text style={styles.titleText}>Add Payment Method</Text>
    //           <TouchableOpacity onPress={() => onClose()}>
    //             <Image
    //               source={require('../../assets/images/close.png')}
    //               style={styles.crossImage}
    //             />
    //           </TouchableOpacity>
    //         </View>
    //         <KeyboardAwareScrollView
    //           style={{backgroundColor: 'transparent'}}
    //           keyboardShouldPersistTaps="handled"
    //           enableOnAndroid={true}>
    //           <View style={styles.webViewContainer}>
    //             <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />

    //               <WebView
    //           ref={webviewRef}
    //           injectedJavaScript={runFirst}
    //           source={{html: htmlContent}}
    //           javasScriptEnabled={true}
    //           originWhitelist={['*']}
    //           automaticallyAdjustContentInsets
    //           javaScriptEnabledAndroid={true}
    //           onMessage={onMessage}
    //           scrollEnabled={true}
    //           scalesPageToFit={false}
    //         />
    //           </View>
    //         </KeyboardAwareScrollView>
    //         <View style={styles.footerContainer}>
    //           <TouchableOpacity
    //             style={styles.closebtnContainer}
    //             onPress={() => onClose()}>
    //             <Text style={styles.closebtnText}>Close</Text>
    //           </TouchableOpacity>
    //         </View>
    //       </View>
    //     </View>
    //   </Modal>
    // </TouchableWithoutFeedback>
  );
};

export default AddPayment;


// import React, {useEffect, useRef, useState} from 'react';
// import {
//   View,
//   Text,
//   Image,
//   Modal,
//   TouchableOpacity,
//   Alert,
//   TouchableWithoutFeedback,
//   StyleSheet,
//   SafeAreaView,
// } from 'react-native';
// import {apiService} from '../../services/api.service';

// import {AppStorage} from '../../services/async-storage';
// import {WebView} from 'react-native-webview';
// import {
//   heightPercentageToDP as hp,
//   widthPercentageToDP as wp,
// } from 'react-native-responsive-screen';
// import {styles} from '../../assets/global-css/add-agenda';
// import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
// import ApiLoader from '../../shared/components/ui/api-loader';
// const AddPayment = ({showModal, onClose, updateState, stateList}) => {
//   const [enrollmentDetails, setEnrollmentDetails] = useState([]);
//   const [paymentAmountTotal, setPaymentAmount] = useState(0);
//   const [paymentAmountDetail, setpaymentAmountDetail] = useState([]);
//   const [paymentMethods, setpaymentMethods] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showDropdownModal, setDropDownModal] = useState(false);
//   const [selectedPaymentMethod, setSelectPaymentMethod] = useState('');
//   const [showAddPaymentModal, setAddPaymentModal] = useState(false);
//   const [dropdownList, setDropDownList] = useState([]);
//   const [showAddCard, setShowAddCard] = useState(false);
//   const [totalbalnce, setTotalBalance] = useState(0);
//   const [enrollementBalance, setEnrollmentBalance] = useState([]);
//   const [customerVaultId, setcustomerVaultId] = useState(0);
//   const [transactiondetail, setTransactionDetail] = useState([]);
//   const [paymentResponse, setPaymentResponse] = useState([]);
//   const [clientId, setclientId] = useState(0);
//   const [paymentAmounts, setPaymentAmounts] = useState([]);
//   const [amountRecived, setAmountReceived] = useState(false);
//   const [token, setToken] = useState('');
//   const runFirst = `var myVar; 
// function myFunction() {

//    myVar = setTimeout(showPage, 3000);
//  }


//  document.addEventListener('DOMContentLoaded', myFunction());

// document.addEventListener("message", message => {

//   try {
//     const globalCodes = JSON.parse(message.data);
//     const stateDropdownElement = document.getElementById("state");
    
//     for(const code of globalCodes.globalcode) {
//       const option = document.createElement('option');
//       option.innerText = code.Description;
//       option.value = code.Id;
//       stateDropdownElement.appendChild(option);
//     }
//   } catch(error) {
    
//   }
// });

// window.addEventListener("message", message => {

//      try {
//        const globalCodes = JSON.parse(message.data);
//        const stateDropdownElement = document.getElementById("state");
       
//        for(const code of globalCodes.globalcode) {
//          const option = document.createElement('option');
//          option.innerText = code.Description;
//          option.value = code.Id;
//          stateDropdownElement.appendChild(option);
//        }
//      } catch(error) {
      
//      }
//    });
   

//  function showPage() {
//    document.getElementById("loader").style.display = "none";
  


//    CollectJS.configure({
//      'callback': function (response) {
//       Validate(response)
//       window.ReactNativeWebView.postMessage(JSON.stringify({fname:document.getElementById("fname").value,
//       lname:document.getElementById("lname").value,
//       address:document.getElementById("address").value,
//       city:document.getElementById("city").value,
//       state:document.getElementById("state").value,
//       zip:document.getElementById("zip").value,
    
//      token:response.token,
//       ccn:response.card.number,
//       expiry:response.card.exp,
//       cardType:response.card.type,
      
      
//      }));
     
//      },
//      variant: 'inline',
//      googleFont: 'Abel',

//      validCss: {
//        color: '#000000'
//      },

//      customCss: {
//        'border-color': '#ffffff',
//        'border-style': 'solid',
//        'height':'100%',
//      },
//      focusCss: {
//         'border-color': '#2196F3',
//        'border-style': 'solid',
//        'border-width': '2px'
//      },
//      fields: {
//        cvv: {
//          placeholder: 'CVV',          
//        },
//        ccnumber: {
//            placeholder: 'Credit Card'
        
//        },
//        ccexp: {
//            placeholder: 'MM / YY'
//        }
//      },
//      validationCallback : function(field, status, message) {
//        if (status) {
//            var message = field + " is now OK: " + message;
//            document.getElementById("error").innerHTML = '';
//        } else {
//          var message = field + " is now Invalid: " + message;
//            document.getElementById("error").innerHTML = message;
//        }
     
//    },

//    });
//    document.getElementById("myDiv").style.display = "block";
//  }
//  document.addEventListener('DOMContentLoaded',myFunction());
//  function Validate(response) {
 
//    let firstname = document.getElementById("fname").value;
//    let lname=document.getElementById("lname").value;
//    let address=document.getElementById("address").value;
//    let city=document.getElementById("city").value;
//   let state=document.getElementById("state").value;
//    let zip=document.getElementById("zip").value;
  
//    let text;
//    if (firstname==='') {
//      text = "Please enter firstname";
//    } else if (lname===''){
//      text = "Please enter lastname";
//    }
//    else if(address===''){
//      text = "Please enter address";
//    }
//    else if(city===''){
//      text = "Please enter city";
//    }
//    else if(state===''){
//      text = "Please enter state";
//    }
//    else if(zip===''){
//      text = "Please enter zip code";
//    }
//    else if(zip===''){
//      text = "Please enter zip code";
//    }

//    else {
//       text=''
//    }
 

//    document.getElementById("error").innerHTML = text;
//  }

//      CollectJS.configure({
//        'callback': function (response) {
//         Validate(response)
//         window.ReactNativeWebView.postMessage(JSON.stringify({fname:document.getElementById("fname").value,
//         lname:document.getElementById("lname").value,
//         address:document.getElementById("address").value,
//         city:document.getElementById("city").value,
//         state:document.getElementById("state").value,
//         zip:document.getElementById("zip").value,
      
//        token:response.token,
//         ccn:response.card.number,
//         expiry:response.card.exp,
//         cardType:response.card.type,
        
        
//        }));
       
//        },
//        variant: 'inline',
//        googleFont: 'Abel',
  
//        validCss: {
//          color: '#000000'
//        },

//        customCss: {
//          'border-color': '#ffffff',
//          'border-style': 'solid',
//          'height':'100%',
//        },
//        focusCss: {
//           'border-color': '#2196F3',
//          'border-style': 'solid',
//          'border-width': '2px'
//        },
//        fields: {
//          cvv: {
//            placeholder: 'CVV',          
//          },
//          ccnumber: {
//              placeholder: 'Credit Card'
          
//          },
//          ccexp: {
//              placeholder: 'MM / YY'
//          }
//        },
//        validationCallback : function(field, status, message) {
//          if (status) {
//              var message = field + " is now OK: " + message;
//              document.getElementById("error").innerHTML = '';
//          } else {
//            var message = field + " is now Invalid: " + message;
//              document.getElementById("error").innerHTML = message;
//          }
       
//      },

//      });`;

//   const htmlContent = `<head>
//      <meta name="viewport" content="width= 320,initial-scale=0.7,minimum-scale=1.0,maximum-scale=1.0" />
   
//      <!-- COLLECT.JS INLINE -->
//      <script src="https://centavo.transactiongateway.com/token/Collect.js"
//            data-tokenization-key="${token}"></script>
//          window.addEventListener("message", message => {
//                 alert(message.data) 
//               });
//          </script>
//          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
//          <style>
//          html {
//              font-family: 'Abel';
//          }
       
//          .buttonload {
//            background-color: #FFFFFF; /* Green background */
//            border: none; /* Remove borders */
//            color: black; /* White text */
           
//            font-size: 16px; /* Set a font-size */
//            margin: auto;
//           position: absolute;
//           left:50%;
//           top:40%;
//           transform: translate(-50%, -50%);
//          width: 60%;
//         padding: 10px;
   
//          }
//          #loader {
//            width: 100%;
//            height: 100%;
          
//          }
         
//          @-webkit-keyframes spin {
//            0% { -webkit-transform: rotate(0deg); }
//            100% { -webkit-transform: rotate(360deg); }
//          }
         
//          @keyframes spin {
//            0% { transform: rotate(0deg); }
//            100% { transform: rotate(360deg); }
//          }
         
//          /* Add animation to "page content" */
//          .animate-bottom {
//            position: relative;
//            -webkit-animation-name: animatebottom;
//            -webkit-animation-duration: 1s;
//            animation-name: animatebottom;
//            animation-duration: 1s
//          }
         
//          @-webkit-keyframes animatebottom {
//            from { bottom:-100px; opacity:0 } 
//            to { bottom:0px; opacity:1 }
//          }
         
//          @keyframes animatebottom { 
//            from{ bottom:-100px; opacity:0 } 
//            to{ bottom:0; opacity:1 }
//          }
         
//          #myDiv {
//            display: none;
//            text-align: center;
//            margin:10px
//          }
         
//          .pageTitle {
//              text-align: center;
//              margin-top: 20px;
//              font-size: 40px;
//              font-family: "Domine" !important;
//          }
         
//          .form-group {
//              width: 290px;
//          }
         
//          .formInner {
//              font-family: 'Abel' !important;
//              width: 500px;
//              max-width: 190%;
//              display: flex;
//              flex-wrap: wrap;
//              justify-content: space-between;
//              margin: 20px auto;
            
//          }
//          #state{
//             width:100%;
//             height:20px;
//             margin-bottom: 10px;
        
//          }
//          #payButton {
//              width: 100px;
//              display: block;
//              margin: 20px auto;
//              height: 30px !important;
//              font-size: 15px;
//              background-color: #2196F3;
//              border-color: #1CC48B;
//              box-shadow: 0 3px 10px #bbbbbb;
//              border-radius:5px;
//              color: white;
//          },
     
         
//          #payButton:hover {
//              background-color: #2196F3;
//              border-color: #19C687;
//              box-shadow: 0 3px 4px #bbbbbb;
//          }
         
//          #payButton:active {
//              opacity: 0.7;
//          }
         
//          .checkboxLabel {
//              margin: 0 0 0 7px;
//          }
//          .address{
//            border-radius: 2px;
         
//            width: 100%;
//            margin-bottom: 14px;
//            box-shadow: 0 2px 8px #dddddd;
//            font-size: 16px;
//            transition: 200ms;
//            height:auto;
//          }
//          .address input:focus {
//            border: 2px solid #2196F3;
//            outline: none !important;
//        }
//        .address:hover {
//          box-shadow: 0 2px 4px #dddddd;
//      }
//      .address input {
//        border: 3px solid #FFFFFF;
//        width: 100%;
//        border-radius: 2px;
//        padding: 4px 8px;
//        height:10%
//        background-color:pink;
//    }
//          .payment-field {
//            border-radius: 2px;
//            width: 48%;
//            margin-bottom: 14px;
//            box-shadow: 0 2px 8px #dddddd;
//            font-size: 16px;
//            transition: 200ms;
//            height:auto;
//          }
         
//          .payment-field input:focus  {
//            border: 2px solid #2196F3;
//            outline: none !important;
//        }
         
//          .payment-field:hover {
//              box-shadow: 0 2px 4px #dddddd;
//          }
         
//          .payment-field input{
//            border: 3px solid #FFFFFF;
//            width: 100%;
//            border-radius: 2px;
//            padding: 4px 8px;
//            height:10%
//            background-color:pink;
//        }
         
//          #payment-fields {
//              display: flex;
//              flex-wrap: wrap;
//              justify-content: space-between;
            
//          }
         
//          #ccnumber {
//              width: 100%;
//              font-size: 30px;           
//          }
         
       
//          #cvv {
//              font-size: 30px;
//          }
         
//          #paymentTokenInfo {
//              width: 600px;
//              display: block;
//              margin: 30px auto;
//          }
         
//          .separator {
//              margin-top: 30px;
//              width: 100%;
//          }
   
//        h{
//            color:red
//          }
         
//          @media only screen and (max-width: 320px) {
//              .pageTitle {
//                  font-size: 30px;
//              }
         
//              .theForm {
//                  width: 300px;
//                  max-width: 90%;
//                  margin: auto;
//              }
         
//              .form-group {
//                  width: 100%;
//              }
//          }
//          </style>
//    </head>
//    <body onload="myFunction()" style="margin:0;">
   
//    <div id="loader">
//    <button class="buttonload" style="font-size:20px"</style>
//    <i class="fa fa-spinner fa-spin" style="font-size:22px"></i> Please wait...
//    </button>
//    </div>
   
//    <div style="display:none;" id="myDiv" >
   
//    <form class="theForm" action="">
       
//    <div class="formInner">
//      <div class="payment-field">
//          <input type="text" name="fname" id="fname" placeholder="First Name"  autofocus>
//      </div>
//      <div class="payment-field">
//          <input type="text" name="lname" id="lname" placeholder="Last Name" >
//      </div>
   
     
//    <div class="address">
//    <input type="text" name="address" id="address" placeholder="Address" >
//    </div>
//    <div class="address">
//    <input type="text" name="city" id="city" placeholder="City" >
//    </div>
   
//    <select class="option" id="state">
//    <option value="alaska">Select state </option>
 
//    </select>
   
//    <div class="address">
//    <input type="text" name="zip" id="zip" placeholder="ZIP Code" >
//    </div>
   
//      <div id="payment-fields">
//           <div class="payment-field" id="ccnumber"></div>
//          <div class="payment-field" id="ccexp"></div>
//          <div class="payment-field" id="cvv"></div>
//      </div>
//      <h id="error"></h>
   
//    </div>
   
//    <button type="submit"  onclick=""  id="payButton" class="btn btn-primary btn-block">
//    Submit
//    </button>
//    </form>
//    </div>
   
//    </body>`;

//   const getStates = () => {
//     const data = {
//       CategoryName: 'state',
//       RecordDeleted: 'N',
//     };
//     apiService.post('GETGLOBALCODES', data).then(
//       (response) => {
//         console.log('global code response', response);
//         if (response.data.Success) {
//           let globalcode = [];
//           webviewRef.current.postMessage(
//             JSON.stringify({globalcode: response.data.GlobalCode}),
//           );
//         }
//       },
//       (error) => {
//         if (error) {
//           if (error == 'Unauthorized access') {
//             Alert.alert('Warning!', 'Session expired. Please login again', [
//               {
//                 text: 'OK',
//                 onPress: () => navigation.navigate('Login'),
//               },
//             ]);
//           } else {
//             Alert.alert('Warning!', error, [
//               {
//                 text: 'OK',
//               },
//             ]);
//           }
//         }
//       },
//     );
//   };
//   useEffect(async () => {
//     // let respo_storage = await AppStorage.getToken();
//     // setClientId(respo_storage.data.ClientId);
//     let urlDetail = await AppStorage.getApi_Url();
//     console.log('Url detail in add modal11', urlDetail.tokenization_key);
//     setToken(urlDetail.tokenization_key);
//   }, []);
//   useEffect(async () => {
//     // getStates();
//   }, []);

//   const onMessage = (data) => {
//     // setLoading(true);

//     console.log('response', data.nativeEvent.data);
//     const cardDetails = JSON.parse(data.nativeEvent.data);
//     console.log('html response', cardDetails);
//     const expiry = cardDetails.expiry;

//     const Expyear = String(expiry).slice(-2);
//     const ExpMonth = String(String(expiry).slice(0, 2));

//     const last4Str = String(cardDetails.ccn).slice(-4);
//     const cardNumb = Number(last4Str);

//     const params = {
//       ClientId: clientId,
//       cardnumber: cardNumb,
//       cardtype: cardDetails.cardType,
//       ccexpmonth: ExpMonth,
//       ccexpyear: Expyear,
//       payment_token: cardDetails.token,
//       first_name: cardDetails.fname,
//       last_name: cardDetails.lname,
//       address: cardDetails.address,
//       city: cardDetails.city,
//       state: cardDetails.state,
//       zip: cardDetails.zip,
//     };
//     console.log('params', params);
//     // if (
//     //   cardDetails.token === '' ||
//     //   cardDetails.fname === '' ||
//     //   cardDetails.lname === '' ||
//     //   cardDetails.address === '' ||
//     //   cardDetails.city === '' ||
//     //   cardDetails.state === '' ||
//     //   cardDetails.zip === ''
//     // ) {
//     //   // alert("Please fill all details")
//     //   setLoading(false);
//     // } else {
//     //   setLoading(true);
//     //   console.log('params', params);
//     //   apiService.post('ADDPAYMENTMETHOD', params).then(
//     //     (response) => {
//     //       console.log('payment response', response.data);
//     //       if (response?.data?.Success) {
//     //         setLoading(false);
//     //         Alert.alert('Alert!', response?.data?.Message, [
//     //           {
//     //             text: 'Cancel',
//     //             onPress: () => null,
//     //             style: 'cancel',
//     //           },
//     //           {
//     //             text: 'Ok',
//     //             onPress: () => onSubmit(),
//     //           },
//     //         ]);
//     //       } else {
//     //         setLoading(false);
//     //         alert(response?.data?.Message);
//     //       }
//     //     },
//     //     (error) => {
//     //       setLoading(false);
//     //       if (error) {
//     //         Alert.alert('Warning!', error, [
//     //           {
//     //             text: 'OK',
//     //           },
//     //         ]);
//     //       }
//     //     },
//     //   );
//     // }
//   };
//   const webviewRef = useRef();

//   return (
//     <SafeAreaView style={{flex: 1}}>
//       <WebView
//         ref={webviewRef}
//         injectedJavaScript={runFirst}
//         source={{html: htmlContent}}
//         javasScriptEnabled={true}
//         originWhitelist={['*']}
//         automaticallyAdjustContentInsets
//         javaScriptEnabledAndroid={true}
//         onMessage={onMessage}
//         scrollEnabled={true}
//         scalesPageToFit={false}
//       />
//     </SafeAreaView>
//     //    <TouchableWithoutFeedback>
//     //   <Modal statusBarTranslucent={true} visible={showModal} transparent={true}>
//     //     <View style={styles.mainContainer}>
//     //       <View
//     //         style={{
//     //           height: hp('70%'),
//     //           width: wp('85%'),
//     //           backgroundColor: '#FFFFFF',
//     //           borderRadius: 5,
//     //         }}>
//     //         <View style={styles.modalTitleContainer}>
//     //           <Text style={styles.titleText}>Add Payment Method</Text>
//     //           <TouchableOpacity onPress={() => onClose()}>
//     //             <Image
//     //               source={require('../../assets/images/close.png')}
//     //               style={styles.crossImage}
//     //             />
//     //           </TouchableOpacity>
//     //         </View>
//     //         <KeyboardAwareScrollView
//     //           style={{backgroundColor: 'transparent'}}
//     //           keyboardShouldPersistTaps="handled"
//     //           enableOnAndroid={true}>
//     //           <View style={styles.webViewContainer}>
//     //             <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />

//     //               <WebView
//     //           ref={webviewRef}
//     //           injectedJavaScript={runFirst}
//     //           source={{html: htmlContent}}
//     //           javasScriptEnabled={true}
//     //           originWhitelist={['*']}
//     //           automaticallyAdjustContentInsets
//     //           javaScriptEnabledAndroid={true}
//     //           onMessage={onMessage}
//     //           scrollEnabled={true}
//     //           scalesPageToFit={false}
//     //         />
//     //           </View>
//     //         </KeyboardAwareScrollView>
//     //         <View style={styles.footerContainer}>
//     //           <TouchableOpacity
//     //             style={styles.closebtnContainer}
//     //             onPress={() => onClose()}>
//     //             <Text style={styles.closebtnText}>Close</Text>
//     //           </TouchableOpacity>
//     //         </View>
//     //       </View>
//     //     </View>
//     //   </Modal>
//     // </TouchableWithoutFeedback>
//   );
// };

// export default AddPayment;
