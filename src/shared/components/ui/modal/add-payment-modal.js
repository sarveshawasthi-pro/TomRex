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
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {WebView} from 'react-native-webview';
import {apiService} from '../../../../services/api.service';
import ApiLoader from '../../../../shared/components/ui/api-loader';
import {AppStorage} from '../../../../services/async-storage';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
const AddPaymentModal = ({showModal, onClose, updateState}) => {
  const [isLoading, setLoading] = useState(false);
  const [clientId, setClientId] = useState('');
  const [token, setToken] = useState('');
  const webviewRef = useRef();
  useEffect(() => {
    getToken();
  }, []);

  const getToken = async () => {
    let respo_storage = await AppStorage.getToken();
    setClientId(respo_storage.data.ClientId);
    let urlDetail = await AppStorage.getApi_Url();
    console.log('Url detail in add modal', urlDetail.tokenization_key);
    setToken(urlDetail.tokenization_key);
  };
  const onSubmit = () => {
    onClose();
    updateState();
  };

  const onMessage = data => {
    setLoading(true);
    const cardDetails = JSON.parse(data.nativeEvent.data);
    const expiry = cardDetails.expiry;
    const last4Str = String(cardDetails.ccn).slice(-4);
    console.log('card number***', last4Str);
    const cardNumb = Number(last4Str);
    console.log('cardNumb+++', cardNumb);

    const params = {
      ClientId: clientId,
      cardnumber: cardNumb,
      cardtype: cardDetails.cardType,
      ccexp: expiry,
      payment_token: cardDetails.token,
      first_name: cardDetails.fname,
      last_name: cardDetails.lname,
      address: cardDetails.address,
      city: cardDetails.city,
      state: cardDetails.state,
      zip: cardDetails.zip,
    };
    console.log('params', params);
    if (
      cardDetails.token === '' ||
      cardDetails.fname === '' ||
      cardDetails.lname === '' ||
      cardDetails.address === '' ||
      cardDetails.city === '' ||
      cardDetails.state === '' ||
      cardDetails.zip === ''
    ) {
      setLoading(false);
    } else {
      setLoading(true);
      console.log('params', params);
      apiService.post('ADDPAYMENTMETHOD', params).then(
        response => {
          console.log('payment response', response.data);
          if (response?.data?.Success) {
            setLoading(false);
            Alert.alert('Success', response?.data?.Message, [
              {
                text: 'Ok',
                onPress: () => onSubmit(),
              },
            ]);
          } else {
            setLoading(false);
            alert(response?.data?.Message);
          }
        },
        error => {
          setLoading(false);
          if (error) {
            Alert.alert('Warning!', error, [
              {
                text: 'OK',
              },
            ]);
          }
        },
      );
    }
  };
  const htmlContent = `<head>
  <meta name="viewport" content="width= 320,initial-scale=0.7,minimum-scale=1.0,maximum-scale=1.0" />

  <!-- COLLECT.JS INLINE -->
  <script src="https://secure.safewebservices.com/token/Collect.js"
        data-tokenization-key="${token}"></script>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
    
  <style>
    html {
      font-family: 'Times New Roman';
      box-sizing: border-box;
    }

    .theForm {
      width: 90%;
      margin: 0 auto;
    }

    .formInner {
      font-family: 'Times New Roman' !important;
      width: 100%;
      margin: 20px auto 10px;
    }

    .formInner .name {
      display: flex;
      gap: 10px;
     
    }

    .formInner input {
      width: calc(100% - 2px);
      height: 35px;
      margin: 4px 0 10px;
      background: #fff;
      border: 1px solid #ccc;
      padding: 10px;
      border-radius: 8px;
    }
.payment-field {
  width: calc(100% - 2px);
  height: 35px;
  margin: 4px 0 10px;
  background: #ffffff;
  border: 1px solid #ccc;
  
justify-content:center;
  border-radius: 8px;
align-Items:center;
}
.options{
  color:black
}
  .expiration{
    width: calc(100% - 15px);
    height: 35px;
    margin: 4px 0 10px;
    background: #ffffff;
    border: 1px solid #ccc;
    
  justify-content:center;
    border-radius: 8px;
  align-Items:center;
  }

    .formInner label {
     
    }

    .formInner input:focus-visible {
      outline: none;
    }

    .formcontrol {
      width: 100%;
    }

    .formInner .formcontrol select {
      width: calc(100% - 5px);
      height: 35px;
      margin: 4px 0 10px;
      background: #fff;
      color: #000;
      border: 1px solid #ccc;
      padding: 10px;
      border-radius: 8px;
      font-size: 12px;
    }

    .formInner select:focus-visible {
      outline: none;
    }
    
    .formInner.formcontrol label{
      font-size: 12px;
    }

    .formcontrol label{
      font-size:13px;
    }
     .theForm button {
      width: 100%;
      background-color: #2196F3;
      padding: 10px 20px;
      color: #fff;
      box-shadow: none;
      border: 1px solid #2196F3;
      font-size: 15px;
      border-radius: 8px;
      float: right;
      font-weight: 800;
    }
    #payButton:hover {
      background-color: 	#e5e5e5;
      border-color: #c9c9c9;
      box-shadow: 0 3px 4px #bbbbbb;
  }
    h{
      color:red
    }
  </style>
</head>

<body onload="chkInternetStatus()" style="margin:0;">
  <form class="theForm" action="">

    <div class="formInner">
      <div class="name">
        <div class="formcontrol">
          <label for="fname">First Name</label>
          <input type="text" name="fname" id="fname" autofocus>
        </div>
        <div class="formcontrol">
          <label for="lname">Last Name</label>
          <input type="text" name="lname" id="lname">
        </div>
      </div>
      <div class="formcontrol">
        <label for="address">Address</label>
        <input type="text" name="address" id="address" >
      </div>
      <div class="name">
        <div class="formcontrol">
          <label for="city">City</label>
          <input type="text" name="city" id="city">
        </div>
        <div class="formcontrol">
          <label for="state">State</label>

          <select name="state" id="state">
            <option class="options" value="state 1">Select State</option>
          </select>
        </div>
      </div>
      <div class="formcontrol">
        <label for="zip">ZIP Code</label>

        <input type="number" name="zip" id="zip" >
      </div>
      <div class="formcontrol">
        <label for="cardNumber">Card Number</label>

       
        <div class="payment-field" id="ccnumber"></div>
      </div>
      <div class="name">

        <div class="formcontrol">
          <label for="expirationDate">Expiration Date</label>
          <div class="expiration" id="ccexp"></div>
          
        </div>
        <div class="formcontrol">
          <label for="cvv">CVV</label>
          <div class="payment-field" id="cvv"></div>
        </div>


 
      </div>
      <h id="error"></h>

    </div>

    <button type="submit" onclick="chkInternetStatus()" id="payButton" class="btn btn-primary btn-block">
      Submit
    </button>


  </form>

</body>`;

  const runFirst = `var myVar; 
  var GlobalCode=[{
    "CategoryName": "State",
    "CodeName": "AK",
    "Description": "Alaska",
    "FriendlyName": "AK",
    "Id": 4,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "AL",
    "Description": "Alabama",
    "FriendlyName": "AL",
    "Id": 3,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "AR",
    "Description": "Arkansas",
    "FriendlyName": "AR",
    "Id": 6,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "AZ",
    "Description": "Arizona",
    "FriendlyName": "AZ",
    "Id": 5,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "CA",
    "Description": "California",
    "FriendlyName": "CA",
    "Id": 7,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "CO",
    "Description": "Colorado",
    "FriendlyName": "CO",
    "Id": 8,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "CT",
    "Description": "Connecticut",
    "FriendlyName": "CT",
    "Id": 9,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "DC",
    "Description": "District Of Columbia",
    "FriendlyName": "DC",
    "Id": 11,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "DE",
    "Description": "Delaware",
    "FriendlyName": "DE",
    "Id": 10,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "FL",
    "Description": "Florida",
    "FriendlyName": "FL",
    "Id": 12,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "GA",
    "Description": "Georgia",
    "FriendlyName": "GA",
    "Id": 13,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "HI",
    "Description": "Hawaii",
    "FriendlyName": "HI",
    "Id": 14,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "IA",
    "Description": "Iowa",
    "FriendlyName": "IA",
    "Id": 18,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "ID",
    "Description": "Idaho",
    "FriendlyName": "ID",
    "Id": 15,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "IL",
    "Description": "Illinois",
    "FriendlyName": "IL",
    "Id": 16,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "IN",
    "Description": "Indiana",
    "FriendlyName": "IN",
    "Id": 17,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "KS",
    "Description": "Kansas",
    "FriendlyName": "KS",
    "Id": 19,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "KY",
    "Description": "Kentucky",
    "FriendlyName": "KY",
    "Id": 20,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "LA",
    "Description": "Louisiana",
    "FriendlyName": "LA",
    "Id": 21,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "MA",
    "Description": "Massachusetts",
    "FriendlyName": "MA",
    "Id": 24,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "MD",
    "Description": "Maryland",
    "FriendlyName": "MD",
    "Id": 23,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "ME",
    "Description": "Maine",
    "FriendlyName": "ME",
    "Id": 22,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "MI",
    "Description": "Michigan",
    "FriendlyName": "MI",
    "Id": 25,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "MN",
    "Description": "Minnesota",
    "FriendlyName": "MN",
    "Id": 26,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "MO",
    "Description": "Missouri",
    "FriendlyName": "MO",
    "Id": 28,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "MS",
    "Description": "Mississippi",
    "FriendlyName": "MS",
    "Id": 27,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "MT",
    "Description": "Montana",
    "FriendlyName": "MT",
    "Id": 29,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "NC",
    "Description": "North Carolina",
    "FriendlyName": "NC",
    "Id": 36,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "ND",
    "Description": "North Dakota",
    "FriendlyName": "ND",
    "Id": 37,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "NE",
    "Description": "Nebraska",
    "FriendlyName": "NE",
    "Id": 30,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "NH",
    "Description": "New Hampshire",
    "FriendlyName": "NH",
    "Id": 32,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "NJ",
    "Description": "New Jersey",
    "FriendlyName": "NJ",
    "Id": 33,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "NM",
    "Description": "New Mexico",
    "FriendlyName": "NM",
    "Id": 34,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "NV",
    "Description": "Nevada",
    "FriendlyName": "NV",
    "Id": 31,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "NY",
    "Description": "New York",
    "FriendlyName": "NY",
    "Id": 35,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "OH",
    "Description": "Ohio",
    "FriendlyName": "OH",
    "Id": 38,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "OK",
    "Description": "Oklahoma",
    "FriendlyName": "OK",
    "Id": 39,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "OR",
    "Description": "Oregon",
    "FriendlyName": "OR",
    "Id": 40,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "PA",
    "Description": "Pennsylvania",
    "FriendlyName": "PA",
    "Id": 41,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "RI",
    "Description": "Rhode Island",
    "FriendlyName": "RI",
    "Id": 42,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "SC",
    "Description": "South Carolina",
    "FriendlyName": "SC",
    "Id": 43,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "SD",
    "Description": "South Dakota",
    "FriendlyName": "SD",
    "Id": 44,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "TN",
    "Description": "Tennessee",
    "FriendlyName": "TN",
    "Id": 45,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "TX",
    "Description": "Texas",
    "FriendlyName": "TX",
    "Id": 46,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "UT",
    "Description": "Utah",
    "FriendlyName": "UT",
    "Id": 47,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "VA",
    "Description": "Virginia",
    "FriendlyName": "VA",
    "Id": 49,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "VT",
    "Description": "Vermont",
    "FriendlyName": "VT",
    "Id": 48,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "WA",
    "Description": "Washington",
    "FriendlyName": "WA",
    "Id": 50,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "WI",
    "Description": "Wisconsin",
    "FriendlyName": "WI",
    "Id": 52,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "WV",
    "Description": "West Virginia",
    "FriendlyName": "WV",
    "Id": 51,
    "RecordDeleted": "N"
  }, {
    "CategoryName": "State",
    "CodeName": "WY",
    "Description": "Wyoming",
    "FriendlyName": "WY",
    "Id": 53,
    "RecordDeleted": "N"
  }]
  chkInternetStatus();
  const stateDropdownElement = document.getElementById("state");
    
  for(const code of GlobalCode) {
    const option = document.createElement('option');
    option.innerText = code.Description;
    option.value = code.Description;
    stateDropdownElement.appendChild(option);
  }

  function myFunction() {
  
     myVar = setTimeout(showPage, 3000);
   }
  
  
   document.addEventListener("onContentLoaded",myFunction());
  

   function chkInternetStatus() {
    if(navigator.onLine) {
      
    } else {
        alert("You're offline. Please check your network connection...");
    }
}

  
   function showPage() {

     document.getElementById("loader").style.display = "none";
    
  
  
     CollectJS.configure({
       'callback': function (response) {
        
       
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
  
   function Validate(response) {
   
     let firstname = document.getElementById("fname").value;
     let lname=document.getElementById("lname").value;
     let address=document.getElementById("address").value;
     let city=document.getElementById("city").value;
     let state=document.getElementById("state").value;
     let zip=document.getElementById("zip").value;
     let ccexp=document.getElementById("ccexp").value;
     
    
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
     else if(ccexp ===''){
       text = "Please enter ccexp code";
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
      color: '#000000',
     
    },

    customCss: {
      'border-color': '#ffffff',
      'border-style': 'solid',
      'height':'28px;',

    },
  
    fields: {
      cvv: {
         
      },
      ccnumber: {
        
       
      },
      ccexp: {
       placeholder:"MM/YY"
      }
    },
    validationCallback : function(field, status, message) {
      if (status) {
          var message = field + " is now OK: " + message;
          document.getElementById("error").innerHTML = '';
      } else {
        if(field==="ccnumber"){
          if(message==="Field is empty"){
            var message = "credit card number "+message;
          }
         
        }
        else if(field==="cvv"){
          if(message==="Field is empty"){
            var message = "CVV "+message;
          }
        }
        else if(field==="ccexp" ){
          if(message==="Field is empty"){
            var message = "Expiration date "+message;
          }

        }
        
          
          document.getElementById("error").innerHTML = message;
      }
    
  },

  });`;

  return (
    <TouchableWithoutFeedback>
      <Modal statusBarTranslucent={true} visible={showModal} transparent={true}>
        <View style={styles.mainContainer}>
          <View style={styles.addMethod}>
            <View style={styles.modalTitleContainer}>
              <Text style={styles.titleText}>Add Payment Method</Text>
              <TouchableOpacity onPress={() => onClose()}>
                <Image
                  source={require('../../../../assets/images/close.png')}
                  style={styles.crossImage}
                />
              </TouchableOpacity>
            </View>
            <KeyboardAwareScrollView
              style={{backgroundColor: 'transparent'}}
              keyboardShouldPersistTaps="handled"
              enableOnAndroid={true}>
              <View style={styles.webViewContainer}>
                <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
                <WebView
                  ref={webviewRef}
                  injectedJavaScript={runFirst}
                  source={{html: htmlContent}}
                  javasScriptEnabled={true}
                  originWhitelist={['*']}
                  automaticallyAdjustContentInsets
                  javaScriptEnabledAndroid={true}
                  onMessage={event => onMessage(event)}
                  scrollEnabled={true}
                  scalesPageToFit={false}
                />
              </View>
            </KeyboardAwareScrollView>
            <View style={styles.footerContainer}>
              <TouchableOpacity
                style={styles.closebtnContainer}
                onPress={() => onClose()}>
                <Text style={styles.closebtnText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </TouchableWithoutFeedback>
  );
};

export default AddPaymentModal;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitleContainer: {
    height: hp('10%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '5%',
    backgroundColor: '#2196F3',
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  addMethod: {
    height: hp('80%'),
    width: wp('85%'),
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
  titleText: {
    fontSize: hp('2.6%'),
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  crossImage: {
    height: hp('5%'),
    width: wp('4%'),
    resizeMode: 'contain',
    marginRight: '6%',
  },
  webViewContainer: {
    height: hp('85.5%'),
    backgroundColor: 'transparent',
    paddingTop: '2%',
  },
  footerContainer: {
    height: hp('9.5%'),
    flexDirection: 'row',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTopWidth: 0.3,
    borderTopColor: '#D6D6D6',
  },
  closebtnContainer: {
    height: '52%',
    width: '20%',
    backgroundColor: '#6C757D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '4%',
    borderRadius: 6,
  },
  closebtnText: {
    fontSize: hp('2%'),
    color: '#FFFFFF',
  },
});
