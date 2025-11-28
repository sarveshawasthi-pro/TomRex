import React, {useEffect, useState, useCallback} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {AppStorage} from '../../services/async-storage';
import {apiService} from '../../services/api.service';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import Header from '../../shared/components/ui/header';
import ApiLoader from '../../shared/components/ui/api-loader';
import {useIsFocused} from '@react-navigation/native';
import {moderateScale} from '../../shared/components/ConvertPixelPoint';

const Sanction = ({navigation}: any) => {
  const [sanctionData, setSanctionData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);

  const extractObjectsWithKeys = (jsonString: string, keys: string[]) => {
    const objectsArray = JSON.parse(`[${jsonString}]`);
    return objectsArray.filter((obj: any) => keys.some((key) => obj[key]));
  };

  const getSanctionData = useCallback(async () => {
    setIsLoading(true);
    const respo_storage = await AppStorage.getToken();
    const {ClientId, CompanyId} = respo_storage?.data;
    if (ClientId) {
      try {
        const res = await apiService.post('GETACTIVESANCTIONS', {
          ClientId: ClientId,
          CompanyId: CompanyId,
        });
        const sanctions = res?.data.Sanctions[0];
        console.log('sanctions data ', sanctions);
        if (sanctions) {
          let fedIrList =
            sanctions['FedIRClientSanctions'] !== null
              ? extractObjectsWithKeys(sanctions.FedIRClientSanctions, [
                  'FederalIncidentReportCode',
                ])
              : [];
          let irList =
            sanctions['IRClientSanctions'] !== null
              ? extractObjectsWithKeys(sanctions.IRClientSanctions, [
                  'IncidentReportCode',
                ])
              : [];

          setSanctionData([...irList, ...fedIrList]);
        }
      } catch (error) {
        console.error('Error fetching sanction data:', error);
      } finally {
        setIsLoading(false);
      }
    }
  }, []);
  const focus = useIsFocused();
  useEffect(() => {
    getSanctionData();
  }, [getSanctionData, focus]);
  console.log('sanction data render ==>', sanctionData);
  return (
    <View style={{flex: 1, backgroundColor: '#E0E0E0'}}>
      <View style={styles.headerContainer}>
        <Header
          drawerIcon
          messageIcon
          bellIcon
          navigation={navigation}
          onBackArrowClick={() => navigation.goBack()}
          isValidScreen={undefined}
        />
      </View>
      {isLoading ? (
        <ApiLoader visibility={isLoading} loadingColor="#80CBC4" />
      ) : (
        <>
          <Text style={styles.title}>Sanctions</Text>
          <View style={styles.listContainer}>
            <FlatList
              data={sanctionData}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[styles.listContent]}
              refreshing={isLoading}
              onRefresh={getSanctionData}
              renderItem={({item}) => (
                <View>
                  {item.ActionDueDate || item.Description ? (
                    <View style={styles.sanctionItem}>
                      <LinearGradient
                        start={{x: 0, y: 0}}
                        end={{x: 1, y: 1}}
                        colors={['#bd481a', '#705be1']}
                        style={styles.gradientContainer}>
                        <Text style={{color: '#fff'}}>
                          {item.IncidentReportCode ||
                            item.FederalIncidentReportCode}
                        </Text>
                        {item.ActionDueDate !== null && (
                          <Text style={{color: '#fff'}}>
                            {`Action Due Date: ${
                              item.ActionDueDate
                                ? moment(item.ActionDueDate).format(
                                    'MM/DD/YYYY',
                                  )
                                : 'N/A'
                            }`}
                          </Text>
                        )}
                      </LinearGradient>
                      <View style={styles.descriptionContainer}>
                        {item?.IncidentReportCode ? (
                          item?.Hours !== null ? (
                            <Text>
                              {`${item?.IncidentReportCode}`}-{' '}
                              {`${item?.Headline} `}
                              {`(${moment(item?.ReportingDate).format(
                                'MM/DD/YYYY',
                              )})`}
                              {`\n`}
                              {`${item?.SanctionType} `}-
                              {` ${item?.HoursCompleted} of `}
                              {`${item?.Hours} completed`}
                            </Text>
                          ) : (
                            <Text>
                              {`${item?.IncidentReportCode}`}-{' '}
                              {`${item?.Description} `}
                              {`(${moment(item?.ReportingDate).format(
                                'MM/DD/YYYY',
                              )})`}
                              {`\n`}
                              {`${item?.SanctionType} `}
                            </Text>
                          )
                        ) : item?.Hours !== null ? (
                          <Text>
                            {`${item?.FederalIncidentReportCode}`}-{' '}
                            {`${item?.Description} `}
                            {`(${moment(item?.ReportingDate).format(
                              'MM/DD/YYYY',
                            )})`}
                            {`\n`}
                            {`${item?.SanctionType} `}-
                            {` ${item?.HoursCompleted} of `}
                            {`${item?.Hours} completed`}
                          </Text>
                        ) : (
                          <Text>
                            {`${item?.FederalIncidentReportCode}`}-{' '}
                            {`${item?.Description} `}
                            {`(${moment(item?.ReportingDate).format(
                              'MM/DD/YYYY',
                            )})`}
                            {`\n`}
                            {`${item?.SanctionType} `}
                          </Text>
                        )}
                      </View>
                    </View>
                  ) : null}
                </View>
              )}
              ListEmptyComponent={
                <View
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    // backgroundColor: 'red',
                  }}>
                  <Text style={{color: 'black', fontSize: moderateScale(16)}}>
                    There are no sanctions to display
                  </Text>
                </View>
              }
            />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: '8%',
    width: '100%',
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    paddingHorizontal: 10,
    paddingVertical: 20,
    backgroundColor: '#fff',
    marginBottom: 5,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 30,
  },
  listContent: {
    marginTop: 20,
    gap: 20,
    paddingBottom: 20,
    flex: 1,
  },
  sanctionItem: {
    borderColor: '#000',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 5,
    overflow: 'hidden',
  },
  gradientContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  descriptionContainer: {
    padding: 20,
    backgroundColor: '#fff',
  },
});

export default Sanction;

import {useRef} from 'react';

const BOUNCE_RATE = 2000;
