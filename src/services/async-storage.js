import AsyncStorage from '@react-native-async-storage/async-storage';

const key = {
  USER_TOKEN: 'USER_TOKEN',
  TOKEN_APPEND: ' TOKEN_APPEND',
  GET_AGENDA_LABEL: 'GET_AGENDA_LABEL',
  GET_SOURCE: 'GET_SOURCE',
  DEVICE_FCM_TOKEN_SAVE: 'DEVICE_FCM_TOKEN_SAVE',
  API_URL: 'API_URL',
};

const AppStorage = {
  async saveKey(keyName, value) {
    try {
      await AsyncStorage.setItem(keyName, value);
    } catch (e) {}
  },
  async clearAsyncStorage() {
    try {
      await AsyncStorage.clear();
    } catch (error) {}
  },

  async removeData(keyName) {
    try {
      return await AsyncStorage.removeItem(keyName);
    } catch (e) {}
  },
  async getTokenAppendBool() {
    try {
      let response = await AsyncStorage.getItem(key.TOKEN_APPEND);
      response1 = JSON.parse(response);
      return response1;
    } catch (error) {
      //("token get",error)
    }
  },
  async getSource() {
    try {
      let response = await AsyncStorage.getItem(key.GET_SOURCE);
      response1 = JSON.parse(response);
      return response1;
    } catch (error) {
      //("token get",error)
    }
  },
  async getToken() {
    try {
      let response = await AsyncStorage.getItem(key.USER_TOKEN);
      let response1 = JSON.parse(response);

      return response1;
    } catch (error) {}
  },

  async getApi_Url() {
    try {
      let response = await AsyncStorage.getItem(key.API_URL);
      response1 = JSON.parse(response);
      return response1;
    } catch (error) {}
  },

  async getAgendaFilterLabel() {
    try {
      let response = await AsyncStorage.getItem(key.GET_AGENDA_LABEL);
      response1 = JSON.parse(response);
      return response1;
    } catch (error) {}
  },

  async getIOSLocationPermission() {
    try {
      let response = await AsyncStorage.getItem('IOSLocation');
      console.log('Location Permission from storage', JSON.parse(response));
      let response1 = JSON.parse(response);
      return response1;
    } catch (error) {}
  },
  async getDeviceToken_id() {
    try {
      let response = await AsyncStorage.getItem(key.DEVICE_FCM_TOKEN_SAVE);
      return response;
    } catch (error) {}
  },
  async getTokenAppendBool() {
    try {
      let response = await AsyncStorage.getItem(key.TOKEN_APPEND);
      response1 = JSON.parse(response);
      return response1;
    } catch (error) {}
  },

  async clearAsyncStorage() {
    try {
      let response = await AsyncStorage.clear();
    } catch (error) {}
  },
};

export { AppStorage, key };
