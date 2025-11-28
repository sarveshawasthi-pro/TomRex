import { Alert } from 'react-native';

export const SourceList = [
  {
    label: 'Alpha House',
    value: 'alpha.tomrex.net',
    apiUrl: 'https://tomcloudapi.azurewebsites.net',
    tokenization_key: '5JC46e-5sB3hP-sR5yKY-S8jQ9z',
  },
  {
    label: 'Beta/Compass',
    value: 'betacompass.tomrex.net',
    apiUrl: 'https://tomcloudapi.azurewebsites.net',
    tokenization_key: '5JC46e-5sB3hP-sR5yKY-S8jQ9z',
  },
  {
    label: 'Passages',
    value: 'passages.tomrex.net',
    apiUrl: 'https://tomcloudapi.azurewebsites.net',
    tokenization_key: '5JC46e-5sB3hP-sR5yKY-S8jQ9z',
  },
  {
    label: 'Butte PRC',
    value: 'butte.tomrex.net',
    apiUrl: 'https://tomcloudapi.azurewebsites.net',
    tokenization_key: '5JC46e-5sB3hP-sR5yKY-S8jQ9z',
  },
  {
    label: 'Butte WTC',
    value: 'buttewtc.tomrex.net',
    apiUrl: 'https://tomcloudapi.azurewebsites.net',
    tokenization_key: '5JC46e-5sB3hP-sR5yKY-S8jQ9z',
  },
  {
    label: 'Gallatin County Re-Entry Program',
    value: 'gcrp.tomrex.net',
    apiUrl: 'https://tomcloudapi.azurewebsites.net',
    tokenization_key: '5JC46e-5sB3hP-sR5yKY-S8jQ9z',
  },
  {
    label: 'Alternatives (Playground)',
    value: 'tomrex2test.azurewebsites.net',
    apiUrl: 'https://tomcloudapitest.azurewebsites.net',
    tokenization_key: '8J7B89-gNTRAq-RT5rzz-uns3gC',
  },
  {
    label: 'Alternatives (Playground Beta/Compass)',
    value: 'tomrex2test.azurewebsites.net',
    apiUrl: 'https://tomcloudapitest.azurewebsites.net',
    tokenization_key: '8J7B89-gNTRAq-RT5rzz-uns3gC',
  },

  {
    label: 'Dits Server',
    //value: '92.204.135.120',
    value: '125.20.117.34',
    // apiUrl: 'http://92.204.135.120:8099',
    apiUrl: 'http://125.20.117.34:8080',
    tokenization_key: '8J7B89-gNTRAq-RT5rzz-uns3gC',
  },
];

export const APP_STORE_LINK =
  'https://apps.apple.com/in/app/tomrex/id1601647281';
export const PLAY_STORE_LINK =
  'https://play.google.com/store/apps/details?id=com.tomrex';

export const ASSESSMENT_ALERT = () => {
  return Alert.alert(
    'New Assesment',
    'An assessment has been assigned to you. Please use the TOMREX web application to complete the assessment. See your case manager if you do not know how to do this.',
    [
      {
        text: 'OK',
        onPress: () => console.log('assesment'),
      },
    ],
  );
};
