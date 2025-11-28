import axios from 'axios';
import { Platform } from 'react-native';
import { APP_URLS, getApiUrl } from '../config/api.config';
import { AppStorage } from '../services/async-storage';
import { errorLogApi } from './errorLogApi';

axios.interceptors.request.use(
  async request => {
    if (request.data instanceof FormData) {
      console.log('request is in formdata');
      if (request.method.toUpperCase() === 'POST') {
        request.headers['Content-Type'] = 'multipart/form-data; ';
      }
    } else {
      if (request.method.toUpperCase() === 'POST') {
        request.headers['Content-Type'] = 'application/json';
      }
    }

    let source = await AppStorage.getSource();
    request.headers.source = source;
    let getTokenBool = await AppStorage.getTokenAppendBool();
    if (getTokenBool !== null) {
      let getToken = await AppStorage.getToken();
      let token = getToken.data.Token;
      request.headers['Authorization'] = 'Bearer ' + token;
    }
    console.log('request____', request);
    return request;
  },
  error => {
    return Promise.reject(error);
  },
);

//declare a response interceptor
axios.interceptors.response.use(
  async response => {
    if (response?.data?.Success) {
      return Promise.resolve(response); // do something with the response data
    } else {
      errorLogApi(response);
      return Promise.resolve(response);
    }
  },
  async error => {
    const { response } = error;
    console.log('sonu________', error);
    // errorLogApi(error);
    // alert(JSON.stringify(error));
    if (response) {
      const { status, data } = response;
      if (status === 401) {
        return Promise.reject(data);
      } else {
        return Promise.reject('Something went wrong please try again later');
      }
    } else {
      if (error.message === 'Network Error') {
        return Promise.reject(error.message);
      }
    }
  },
);

const get = async endpoint => {
  let abc = await getApiUrl(endpoint);
  return axios.get(abc);
};

const post = async (endpoint, data) => {
  let abc = await getApiUrl(endpoint);
  return axios.post(abc, data);
};

const postAsync = async (endpoint, data) => {
  let abc = await getApiUrl(endpoint);
  return axios.post(abc, data);
};

export const apiService = {
  get,
  post,
  postAsync,
};
