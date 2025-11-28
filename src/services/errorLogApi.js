import { apiService } from './api.service';
import NetInfo from '@react-native-community/netinfo';
import DeviceInfo from 'react-native-device-info';
export const errorLogApi = (data, bool) => {
  let model = DeviceInfo.getModel();
  let brand = DeviceInfo.getBrand();
  let systemVersion = DeviceInfo.getSystemVersion();
  // console.log('brand', brand);
  let devieInfo = Platform.OS + ' ' + brand + ' ' + model + ' ' + systemVersion;
  if (bool === 'native') {
    var dataRequest = {
      ExceptionMsg: JSON.stringify(data),
      ExceptionType: devieInfo,
      ExceptionSource: 'native exception',
    };
  } else {
    var dataRequest = {
      ExceptionMsg: JSON.stringify(data),
      ExceptionType: devieInfo,
      ExceptionSource: data?.config?.url,
    };
  }
  NetInfo.fetch().then(state => {
    if (state.isConnected) {
      // console.log('dataRequest', dataRequest);
      apiService.post('ERRORLOG', dataRequest).then(
        response => {
          // console.log('ErrorLog Done', response);
          return response?.data?.Message;
        },
        error => {
          // console.log('ErrorLog Done', error);
          return error;
        },
      );
    } else {
      // alert("Network Error")
      console.log('Network error');
    }
  });
};
