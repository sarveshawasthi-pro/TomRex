import React from 'react';
import {
  View,
  SafeAreaView,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  BackHandler,
  RefreshControl,
  ActivityIndicator,
  UIManager,
  LayoutAnimation,
  StyleSheet,
  TextInput,
} from 'react-native';
import { createFilter } from 'react-native-search-filter';
import SearchBar from 'react-native-dynamic-search-bar';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import DropDownModal from '../../shared/components/ui/modal/add-agenda-dropdown-modal';
import FormatDateTime from '../../shared/components/functional/date-time-formatter';
// import CheckBox from '@react-native-community/checkbox';
import { CheckBox } from 'react-native-elements';
import CalenderPicker from '../../shared/components/functional/calender-picker';
import { styles } from '../../assets/global-css/financial';
import { apiService } from '../../services/api.service';
import Header from '../../shared/components/ui/header';
import ItemListView from '../../shared/components/ui/listComponent';
import Footer from '../../shared/components/ui/footer';
import TransactionModal from '../../shared/components/ui/modal/transaction-modal';
import ApiLoader from '../../shared/components/ui/api-loader';
import moment from 'moment';
import { styles as datepickerStyle } from '../../assets/global-css/add-agenda';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ReactNativeNumberFormat } from '../../shared/components/functional/currency-formatter';
import { Card } from 'react-native-elements';
import Expandable_ListView from '../Contracts/expandableList';
import { AppStorage } from '../../services/async-storage';
import TimePicker from '../../shared/components/functional/time-picker';
const colors = ['#F7F7F7', '#FFFFFF'];
const KEYS_TO_FILTERS = ['RiskFactor', 'Goal'];

import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { xorBy } from 'lodash';

var schdeuleDepart = new Date();
var selected_date = '';
var selected_time = '';
var selected_dropdownValue = '';
var requiredList = [];
class SurveyDetailForm extends React.Component {
  constructor() {
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      search: '',
      accountDetails: [],
      ContractGoalList: [],
      accountsListArr: [],
      showModal: false,
      transactionDetail: {},
      page: 1,
      limit: 4,
      loadMore: false,
      isLoading: false,
      isRefreshing: false,
      paginationEnabled: true,
      AccordionData: [],
      surveyFieldList: [],
      combinedGlobalCodes: [],
      checked: false,
      isDatePickerVisible: false,
      isTimePickerVisible: false,
      formFields: { KioskClientSurveysAssignedId: '' },
      globalCodeOptions: [],
      showDropdownModal: false,
      globalCodeCategory: [],
      ListBoxContent: [],
      fieldCount: [],
      timerIndex: '',
      selectedDropDown: { name: '', value: '' },
      golobalList: [],
      pickerMode: null,
      dateFields: {},
      existing: false,
      selected: '',
      selected: [],
      ListBoxs: [],
      selected: [],
      dateSelected: '',
      requiredFields: [],
      leavedata: {
        scheduledDeparture_Date: schdeuleDepart,
      },
      categories: [],
      selectedItems: [],
      modalData: new Date(),
    };
  }

  UNSAFE_componentWillMount() {
    this.focusListener = this.props.navigation.addListener(
      'focus',
      async () => {
        let touchableInactive = false;
        if (!touchableInactive) {
          this.touchableInactive = true;
          if (this.focusBackHandler) {
            this.focusBackHandler.remove();
          }
          this.focusBackHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            this.handleBackButtonClick.bind(this),
          );
        }
      },
    );
  }

  onSelectedItemsChange = selectedItems => {
    const listBoxItems = [];
    this.setState({ selectedItems });
  };

  componentWillUnmount() {
    this.focusBackHandler?.remove();
    this.focusListener();
  }

  handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
  }

  handleChange = (type, name, value, number) => {
    const columnName = `${number}`;
    const fieldName = `Column${type}${columnName}`;

    const { formFields } = this.state;
    if (type === 'CheckBox') {
      formFields[name] = !formFields[name];
    } else if (
      type === 'Varchar' ||
      type === 'Text' ||
      type === 'Integer' ||
      type === 'Money'
    ) {
      formFields[name] = value;
    } else if (type === 'GlobalCode') {
      formFields[selected_dropdownValue] = value?.Id;
      this.setState({ golobalList: [...this.state.golobalList, value] });
    }

    this.setState({ ...formFields });
  };

  toggleLoader = loading => {
    this.setState({ isLoading: loading });
  };

  componentDidMount = async () => {
    this.focusListener = this.props.navigation.addListener('focus', () => {
      this.state.formFields = {};
      requiredList = [];
      this.setState({
        surveyFieldList: [],
      });
      this.getSurveyDetail();
    });
  };

  getSurveyDetail = async () => {
    this.toggleLoader(true);

    let response = await AppStorage.getToken();
    let companyId = response.data.CompanyId;
    let surveyDetails = this.props.route.params.surveyDetails;
    let surveyTemplateId = surveyDetails.SurveyTemplateId;
    let clientSurveysAssignedId = surveyDetails.KioskClientSurveysAssignedId;

    // this.state.contractDetails.push(contractDetails);
    let data = {
      SurveyTemplateId: surveyTemplateId,
      KioskClientSurveysAssignedId: clientSurveysAssignedId,
      CompanyId: companyId,
    };

    apiService.post('GETSURVEYFORMDETAILS', data).then(
      response => {
        if (response.status == 200) {
          this.toggleLoader(false);
          this.setState({
            surveyFieldList: response.data.SurveyFieldDetails,
            formFields: {
              KioskClientSurveysAssignedId: clientSurveysAssignedId,
            },
          });

          this.fetchGlobalCodeOptions();
        }
      },
      error => {
        this.toggleLoader(false);
        if (error) {
          if (error == 'Unauthorized access') {
            Alert.alert('Warning!', 'Session expired. Please login again', [
              {
                text: 'OK',
                onPress: () => this.props.navigation.navigate('Login'),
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

  filterList = () => {
    if (this.state.ContractGoalList !== null) {
      this.setState({
        search: '',
        AccordionData: this.state.ContractGoalList,
      });
    }
  };

  TransactionDetails = (item, index) => {
    this.setState({
      showModal: true,
      transactionDetail: item,
      listIndex: index,
    });
  };

  searchUpdated(term) {
    if (this.state.ContractGoalList !== null) {
      this.setState({
        AccordionData: this.state.ContractGoalList.filter(
          createFilter(term, KEYS_TO_FILTERS),
        ),
      });
    }
    if (term == '') {
      this.setState({ paginationEnabled: true });
    } else {
      this.setState({
        paginationEnabled: false,
      });
    }
  }

  hideTransactionModal = () => {
    this.setState({ showModal: false });
  };

  onScrollHandler = () => {
    this.paginate(
      this.state.ContractGoalList,
      this.state.page,
      this.state.limit,
    );
  };

  paginate = (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size,
    );
    if (loadMoreData.length !== 0) {
      this.state.accountsListArr.push(...loadMoreData);
      this.setState({ page: this.state.page + 1, loadMore: false });
    } else {
      this.setState({ loadMore: false });
    }
  };

  _renderFooter = () => {
    if (!this.state.loadMore) return null;
    return (
      <View style={surveyFormStyles.loaderStyle}>
        <ActivityIndicator animating size="large" color="#0288d5" />
        {alert('')}
      </View>
    );
  };

  handleDateConfirm = (dateTime, mode) => {
    const { formFields } = this.state;
    if (mode === 'date') {
      this.setState({ isDatePickerVisible: false });

      var date = new Date(dateTime);

      date = new Date(date.setHours(new Date().getHours()));
      date = new Date(date.setMinutes(new Date().getMinutes()));

      formFields[selected_date] = date.toString();
    } else {
      this.setState({ isTimePickerVisible: false });
      var time = new Date(dateTime);

      if (formFields[selected_time]) {
        var date = new Date(formFields[selected_time]);
        date = new Date(date.setHours(time.getHours()));
        date = new Date(date.setMinutes(time.getMinutes()));

        formFields[selected_time] = date.toString();
      } else {
        alert('Please select date first');
      }
    }

    this.setState({ formFields });
  };

  removeDuplicatesGlobalCodes(arr) {
    const uniqueIds = [];

    const unique = arr.filter(element => {
      const isDuplicate = uniqueIds.includes(element.GlobalCodeCategory);

      if (!isDuplicate) {
        uniqueIds.push(element.GlobalCodeCategory);

        return true;
      }

      return false;
    });

    return unique;
  }

  fetchGlobalCodeOptions = () => {
    const globalCodeTypes = this.state.surveyFieldList.filter(
      field =>
        field.DataTypeText === 'GlobalCode' || field.DataTypeText === 'ListBox',
    );

    const uniQueList = this.removeDuplicatesGlobalCodes(globalCodeTypes);

    const apiCalls = uniQueList.map(type => {
      var requestdata = { CategoryName: type?.GlobalCodeCategory };
      return apiService.post('GETGLOBALCODES', requestdata);
    });

    Promise.all(apiCalls)
      .then(responses => {
        const newGlobalCodeOptions = responses.reduce((options, response) => {
          return options.concat(response.data.GlobalCode);
        }, []);

        this.setState({
          globalCodeOptions: newGlobalCodeOptions,
          isDisableOptions: false,
        });
      })
      .catch(error => {
        this.setState({ isDisableOptions: false });
      });
  };

  onRefresh = () => {
    this.setState({ isRefreshing: true });
    if (this.state.accountsListArr?.length !== 0) {
      this.componentDidMount();
      this.setState({ isRefreshing: false });
    } else {
      this.setState({ isRefreshing: false });
    }
  };

  getCheckBoxValue = () => {};
  onCancel = () => {
    this.setState({ isDatePickerVisible: false, isTimePickerVisible: false });
  };
  setDateTime = (pickerVisibility, name) => {
    const { formFields } = this.state;

    if (pickerVisibility == 'date') {
      this.setState({ isDatePickerVisible: true, isTimePickerVisible: false });
      selected_date = name;
    } else {
      this.setState({ isTimePickerVisible: true, isDatePickerVisible: false });
      selected_time = name;
    }
  };

  getGlobalcodeValues = (item, FieldName) => {
    const globalCode = this.state.globalCodeOptions.filter(
      option => option?.CategoryName === item.GlobalCodeCategory,
    );

    let listIds = [];
    globalCode.map(item => {
      listIds.push({ key: item.Id, value: item.CodeName, colums: FieldName });
    });

    return listIds ? listIds : [];
  };
  onClickCancel = () => {
    var length = Object.keys(this.state.formFields).length;

    if (length > 1) {
      Alert.alert('Warning!', 'All the details will be lost', [
        {
          text: 'Ok',
          onPress: () => this.props.navigation.goBack(),
        },
        {
          text: 'Cancel',
        },
      ]);
    } else {
      this.props.navigation.goBack();
    }
  };

  handleSubmit = async () => {
    const { formFields } = this.state;
    this.toggleLoader(true);
    let response = await AppStorage.getToken();
    var length = Object.keys(formFields).length;

    var finalList = this.removeDuplicates(requiredList);

    var notFilled = [];
    finalList.map(item => {
      if (!formFields.hasOwnProperty(item)) {
        notFilled.push(item);
      }
    });

    if (notFilled.length >= 1) {
      this.toggleLoader(false);
      alert('Please fill all the required details');
    } else {
      var updatedFormFields = { ...formFields };

      Object.keys(updatedFormFields).forEach(key => {
        if (key.startsWith('ColumnCheckBox')) {
          var value = updatedFormFields[key];
          if (value === true) {
            updatedFormFields[key] = 'Y';
            // formFields=updatedFormFields
          } else {
            delete updatedFormFields[key];
          }
        } else if (key.startsWith('ColumnListBox')) {
          const selectedValues = updatedFormFields[key] || [];
          updatedFormFields[key] = selectedValues.join(', ');
        } else if (key.startsWith('ColumnDatetime')) {
          var date = updatedFormFields[key];

          if (date) {
            updatedFormFields[key] = moment(new Date(date)).format(
              'MM-DD-YYYY hh:mm A',
            );
          }
        }
        this.setState({
          formFields: updatedFormFields,
        });
      });

      const data = {
        Json: JSON.stringify(this.state.formFields),
        ModifiedBy: response.data.UserName,
        ClientId: response.data.ClientId,
      };

      apiService.post('SUBMITSURVEYFORM', data).then(
        response => {
          if (response.status == 200) {
            this.toggleLoader(false);
            requiredList = [];
            Alert.alert('Success!', response.data.Message, [
              {
                text: 'OK',
                onPress: () => this.props.navigation.goBack(),
              },
            ]);
            // this.props.navigation.navigate("Survey")
          }
        },
        error => {
          this.toggleLoader(false);
          if (error) {
            if (error == 'Unauthorized access') {
              Alert.alert('Warning!', 'Session expired. Please login again', [
                {
                  text: 'OK',
                  onPress: () => this.props.navigation.navigate('Login'),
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
    }
  };
  hideModal = () => {
    this.setState({
      showDropdownModal: false,
      globalCodeCategory: [],
    });
  };

  updateSelected = (selected, fieldName) => {
    const { formFields } = this.state;
    if (formFields[fieldName]) {
      if (formFields[fieldName].includes(selected.key)) {
        const FilterList = formFields[fieldName]?.filter(
          itm => itm !== selected.key,
        );

        formFields[fieldName] = FilterList;
      } else {
        formFields[fieldName] = [...formFields[fieldName], selected.key];
      }
    } else {
      formFields[fieldName] = [selected.key];
    }
    this.setState({ formFields });
  };
  getRequired = (name, item) => {
    const { requiredFields } = this.state;
    requiredList.push(name);
  };

  removeDuplicates(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
  }
  getGlobalCodes = (item, fieldName) => {
    const { globalCodeOptions, globalCodeCategory } = this.state;

    let friendlyName = globalCodeOptions.filter(
      x => x?.CategoryName === item?.GlobalCodeCategory,
    );
    for (var i = 0; i < friendlyName.length; i++) {
      globalCodeCategory.push({
        label: friendlyName[i].FriendlyName,
        value: friendlyName[i],
      });
    }

    selected_dropdownValue = fieldName;

    this.setState({ showDropdownModal: true });
  };

  setCategories = val => {
    this.setState({
      categories: val,
    });
  };

  onMultiChange() {
    return item =>
      this.setState({
        setSelectedTeams: xorBy(this.state.selectedTeams, [item], 'id'),
      });
  }

  onChange() {
    return val =>
      this.setState({
        selectedTeam: val,
      });
  }

  render() {
    const {
      isLoading,
      surveyFieldList,
      formFields,
      isDatePickerVisible,
      isTimePickerVisible,
      globalCodeCategory,
      showDropdownModal,
      selectedDropDown,
    } = this.state;

    const fieldTypeCounts = {};
    return (
      <SafeAreaView style={styles.mainContainer}>
        <View style={styles.viewHeader}>
          <Header
            drawerIcon={true}
            messageIcon={true}
            bellIcon={true}
            navigation={this.props.navigation}
            isValidScreen={'SurveyForm'}
            onBackArrowClick={this.onClickCancel}
          />
        </View>

        <ApiLoader visibility={isLoading} loadingColor={'#80CBC4'} />
        <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
          nestedScrollEnabled={true}
        >
          <View style={surveyFormStyles.mainView}>
            {surveyFieldList.map(item => {
              var fieldName = item.FieldName;
              if (item?.Required === 'Y') {
                this.getRequired(item.FieldName, item);
              }

              return (
                <View style={surveyFormStyles.colounmStyle}>
                  {item.DataTypeText == 'Headers' ? (
                    <View style={surveyFormStyles.Headers}>
                      <Text style={{ fontSize: hp('3%') }}>
                        {item.ColumnName}
                      </Text>
                    </View>
                  ) : null}
                  {item.DataTypeText == 'HorizontalLine' ? (
                    <View>
                      <View style={surveyFormStyles.horizontalLine}></View>
                    </View>
                  ) : null}
                  {item.DataTypeText == 'StraightText' ? (
                    <View style={surveyFormStyles.straightText}>
                      <Text style={{ fontSize: hp('2.0%') }}>
                        {item.ColumnName}
                      </Text>
                    </View>
                  ) : null}

                  {item.DataTypeText == 'CheckBox' ? (
                    <View style={surveyFormStyles.checkboxContainer}>
                      <CheckBox
                        containerStyle={surveyFormStyles.checkBoxStyle}
                        key={item.Id}
                        checked={formFields[item.FieldName] || false}
                        uncheckedIcon={
                          <Image
                            source={require('../../assets/images/unchecked_checkbox.png')}
                            style={styles.checboxIcon}
                          />
                        }
                        checkedIcon={
                          <Image
                            source={require('../../assets/images/check.png')}
                            style={styles.checboxIcon}
                          />
                        }
                        onPress={() =>
                          // this.setState({checked: !this.state.checked})
                          this.handleChange(
                            item.DataTypeText,
                            item.FieldName,
                            '',
                          )
                        }
                      />
                      <Text
                        style={{
                          fontSize: hp('2.0%'),
                        }}
                      >
                        {item.ColumnName}
                      </Text>
                      {item.Required === 'Y' ? (
                        <Image
                          style={surveyFormStyles.agendaImage}
                          source={require('../../assets/images/required.png')}
                        />
                      ) : null}
                    </View>
                  ) : null}
                  {item.DataTypeText == 'ListBox' ? (
                    <View>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={surveyFormStyles.listBoxLabel}>
                          {item.ColumnName}
                        </Text>
                        {item.Required === 'Y' ? (
                          <Image
                            style={surveyFormStyles.requiredIcon}
                            source={require('../../assets/images/required.png')}
                          />
                        ) : null}
                      </View>
                      <View style={surveyFormStyles.listBoxContainer}>
                        <FlatList
                          style={{ height: hp('10%') }}
                          showsVerticalScrollIndicator={true}
                          nestedScrollEnabled={true}
                          data={this.getGlobalcodeValues(item, fieldName)}
                          ItemSeparatorComponent={this.ItemSeparatorLine}
                          renderItem={({ item, index }) => {
                            return (
                              <View style={{}}>
                                <ItemListView
                                  item={item}
                                  index={index}
                                  selectedList={
                                    formFields[fieldName]
                                      ? formFields[fieldName]
                                      : []
                                  }
                                  updateList={(value, name) => {
                                    this.updateSelected(value, fieldName);
                                  }}
                                  name={fieldName}
                                  formFields={formFields}
                                />
                              </View>
                            );
                          }}
                          keyExtractor={(item1, index) => index}
                        />
                      </View>
                    </View>
                  ) : null}

                  {item.DataTypeText == 'Date' ? (
                    <View style={surveyFormStyles.dateContainer}>
                      <View style={surveyFormStyles.colounmStyle2}>
                        <Text style={{ fontSize: hp('2.0%') }}>
                          {item.ColumnName}
                        </Text>
                        {item.Required === 'Y' ? (
                          <Image
                            style={surveyFormStyles.requiredIcon}
                            source={require('../../assets/images/required.png')}
                          />
                        ) : null}
                      </View>
                      <TouchableOpacity
                        style={surveyFormStyles.datePickerTouchable}
                        onPress={() => {
                          this.setDateTime('date', item.FieldName);
                        }}
                      >
                        <Text style={datepickerStyle.textDateTimeField}>
                          {formFields[item.FieldName]
                            ? moment(
                                new Date(formFields[item.FieldName]),
                              ).format('MM/DD/YYYY')
                            : 'Select Date'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  ) : null}

                  {item.DataTypeText == 'Date' && item.ShowTime == 'Y' ? (
                    <View style={{ marginBottom: hp('1%') }}>
                      <TouchableOpacity
                        style={surveyFormStyles.timePickerTouchable}
                        onPress={() => this.setDateTime('time', item.FieldName)}
                      >
                        <Text
                          style={{ fontSize: hp('1.8%'), paddingLeft: '5%' }}
                        >
                          {formFields[item.FieldName]
                            ? moment(formFields[item.FieldName]).format(
                                'hh:mm A',
                              )
                            : 'Select Time'}
                        </Text>
                        {/* )} */}
                      </TouchableOpacity>
                    </View>
                  ) : null}

                  {item.DataTypeText == 'GlobalCode' ? (
                    <View style={{ marginBottom: hp('1%') }}>
                      <View style={surveyFormStyles.dropdownLabelContainer}>
                        <Text style={{ fontSize: hp('2.0%') }}>
                          {item.ColumnName}
                        </Text>
                        {item.Required === 'Y' ? (
                          <Image
                            style={surveyFormStyles.requiredIcon}
                            source={require('../../assets/images/required.png')}
                          />
                        ) : null}
                      </View>
                      <TouchableOpacity
                        style={surveyFormStyles.onPressGlobalCode}
                        onPress={() =>
                          this.getGlobalCodes(item, item.FieldName)
                        }
                      >
                        {
                          // leavedata.leave_typeText == '' ? (
                          formFields[item.FieldName] ? (
                            <Text style={surveyFormStyles.selectedGlobalCode}>
                              {
                                this.state?.golobalList.find(
                                  itm => formFields[item.FieldName] === itm?.Id,
                                )?.CodeName
                              }
                            </Text>
                          ) : (
                            <Text
                              style={surveyFormStyles.defaultGlobalCodeText}
                            >
                              Select Value
                            </Text>
                          )
                        }

                        <Image
                          source={require('../../assets/images/dropdown_icon.png')}
                          style={surveyFormStyles.dropdownIconStyle}
                        />
                      </TouchableOpacity>

                      {globalCodeCategory?.length !== 0 ? (
                        <DropDownModal
                          showDropdownModal={showDropdownModal}
                          selectedDropdownValue={value => {
                            const filterItem = surveyFieldList.filter(
                              itm => itm?.DataTypeText === 'GlobalCode',
                            );
                            const itemdata = filterItem.findIndex(
                              itm =>
                                itm?.GlobalCodeCategory === value?.CategoryName,
                            );

                            this.setState({
                              selectedDropDown: {},
                            });
                            selectedDropDown['name'] = `GlobalCode${
                              itemdata + 1
                            }`;
                            selectedDropDown['value'] = value.Id;

                            this.handleChange(
                              item.DataTypeText,
                              item.FieldName,
                              value,
                            );
                          }}
                          agendaData={globalCodeCategory}
                          onClose={() => this.hideModal()}
                        />
                      ) : null}
                    </View>
                  ) : null}
                  {item.DataTypeText == 'Text' ? (
                    <View
                      style={{
                        marginBottom: hp('1%'),
                        zIndex: Platform.OS === 'ios' ? -8 : -8,
                      }}
                    >
                      <View style={surveyFormStyles.colounmStyle2}>
                        <Text style={{ fontSize: hp('2.0%') }}>
                          {item.ColumnName}
                        </Text>
                        {item.Required === 'Y' ? (
                          <Image
                            style={surveyFormStyles.requiredIcon}
                            source={require('../../assets/images/required.png')}
                          />
                        ) : null}
                      </View>
                      <View style={surveyFormStyles.TextContainer}>
                        <TextInput
                          placeholder={item.ColumnName}
                          placeholderTextColor="grey"
                          textAlignVertical={'top'}
                          onChangeText={text =>
                            this.handleChange(
                              item.DataTypeText,
                              item.FieldName,
                              text,
                            )
                          }
                          style={surveyFormStyles.TextStyle}
                          multiline={true}
                          numberOfLines={5}
                        />
                      </View>
                    </View>
                  ) : null}
                  {item.DataTypeText == 'Varchar' ? (
                    <View
                      style={{
                        marginBottom: hp('1%'),
                        zIndex: Platform.OS === 'ios' ? -8 : -8,
                      }}
                    >
                      <View style={surveyFormStyles.colounmStyle2}>
                        <Text style={{ fontSize: hp('2.0%') }}>
                          {item.ColumnName}
                        </Text>
                        {item.Required === 'Y' ? (
                          <Image
                            style={surveyFormStyles.requiredIcon}
                            source={require('../../assets/images/required.png')}
                          />
                        ) : null}
                      </View>
                      <View style={surveyFormStyles.varcharContainer}>
                        <TextInput
                          maxLength={247}
                          placeholder={item.ColumnName}
                          style={surveyFormStyles.varcharStyle}
                          onChangeText={text =>
                            this.handleChange(
                              item.DataTypeText,
                              item.FieldName,
                              text,
                            )
                          }
                          //   value={"text"}
                        />
                      </View>
                    </View>
                  ) : null}
                  {item.DataTypeText == 'Integer' ? (
                    <View style={surveyFormStyles.IntegerMainContainer}>
                      <View style={surveyFormStyles.colounmStyle2}>
                        <Text style={{ fontSize: hp('2.0%') }}>
                          {item.ColumnName}
                        </Text>
                        {item.Required === 'Y' ? (
                          <Image
                            style={surveyFormStyles.requiredIcon}
                            source={require('../../assets/images/required.png')}
                          />
                        ) : null}
                      </View>
                      <View style={surveyFormStyles.IntegerInputContainer}>
                        <TextInput
                          placeholder={item.ColumnName}
                          keyboardType="numeric"
                          maxLength={32767}
                          style={surveyFormStyles.IntegerInputStyle}
                          onChangeText={num =>
                            this.handleChange(
                              item.DataTypeText,
                              item.FieldName,
                              num,
                            )
                          }
                        />
                      </View>
                    </View>
                  ) : null}
                  {item.DataTypeText == 'Money' ? (
                    <View style={surveyFormStyles.IntegerMainContainer}>
                      <View style={surveyFormStyles.colounmStyle2}>
                        <Text style={{ fontSize: hp('2.0%') }}>
                          {item.ColumnName}
                        </Text>
                        {item.Required === 'Y' ? (
                          <Image
                            style={surveyFormStyles.requiredIcon}
                            source={require('../../assets/images/required.png')}
                          />
                        ) : null}
                      </View>
                      <View style={surveyFormStyles.MoneyInputContainer}>
                        <TextInput
                          placeholder={item.ColumnName}
                          keyboardType="numeric"
                          style={surveyFormStyles.MoneyInputstyle}
                          maxLength={100}
                          onChangeText={int =>
                            this.handleChange(
                              item.DataTypeText,
                              item.FieldName,
                              int,
                            )
                          }
                          //   value={"text"}
                        />
                      </View>
                    </View>
                  ) : null}
                </View>
              );
            })}
            {surveyFieldList.length != [] ? (
              <View style={surveyFormStyles.cancelButtonContainer}>
                <TouchableOpacity
                  style={surveyFormStyles.onPressCancel}
                  onPress={() => this.onClickCancel()}
                >
                  <Text style={surveyFormStyles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={surveyFormStyles.onPressSubmit}
                  onPress={this.handleSubmit}
                >
                  <Text style={surveyFormStyles.submitText}>Submit</Text>
                </TouchableOpacity>
              </View>
            ) : null}
            <DateTimePickerModal
              isVisible={isDatePickerVisible}
              date={
                formFields[selected_date]
                  ? new Date(formFields[selected_date])
                  : new Date()
              }
              mode="date"
              onConfirm={date => this.handleDateConfirm(date, 'date')}
              onCancel={this.onCancel}
            />
            <TimePicker
              isTimeVisible={isTimePickerVisible}
              mode={'time'}
              CurrentTimeValue={
                formFields[selected_time]
                  ? new Date(formFields[selected_date])
                  : new Date()
              }
              handleTimeConfirm={time => {
                this.handleDateConfirm(time, 'time');
              }}
              onCancel={this.onCancel}
            />
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  }
}
export default SurveyDetailForm;

const surveyFormStyles = StyleSheet.create({
  Headers: {
    width: wp('85%'),
    marginBottom: hp('1%'),
    justifyContent: 'flex-start',
  },
  horizontalLine: {
    height: hp('0.1%'),
    width: wp('85%'),
    backgroundColor: 'lightgray',
  },
  straightText: {
    width: wp('85%'),
    marginBottom: hp('2%'),
    marginLeft: wp('2%'),
  },
  checkboxContainer: {
    width: wp('85%'),
    flexDirection: 'row',
    alignItems: 'center',

    justifyContent: 'flex-start',
  },
  checkBoxStyle: {
    height: hp('4%'),
    width: wp('9%'),
    justifyContent: 'center',
    marginRight: '2%',
  },
  listBoxLabel: {
    fontSize: hp('2.0%'),
    marginLeft: wp('2%'),
  },
  listBoxContainer: {
    marginTop: hp('1%'),
    width: wp('85%'),
    marginHorizontal: wp('2%'),
    marginBottom: hp('1%'),
    height: hp('15%'),
    borderColor: 'grey',
    borderWidth: 1,
  },
  requiredIcon: {
    alignSelf: 'center',
    height: hp('2%'),
    width: wp('2%'),
    resizeMode: 'contain',
    marginLeft: wp('1%'),
    marginBottom: hp('1%'),
  },
  dateContainer: {
    marginBottom: hp('1%'),
    zIndex: Platform.OS === 'ios' ? -8 : -8,
  },
  datePickerTouchable: {
    height: hp('4%'),
    width: wp('85%'),
    justifyContent: 'center',
    marginTop: '3%',
    borderColor: '#000',
    borderWidth: 0.3,
    borderColor: '#000',
    marginHorizontal: wp('2%'),
  },
  timePickerTouchable: {
    height: hp('4%'),
    width: wp('85%'),
    justifyContent: 'center',
    marginTop: '3%',
    borderColor: '#000',
    borderWidth: 0.3,
    borderColor: '#000',
  },
  dropdownLabelContainer: {
    marginLeft: wp('2%'),
    flexDirection: 'row',
  },
  onPressGlobalCode: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4%'),
    width: wp('85%'),
    alignSelf: 'flex-start',
    marginTop: '1%',
    borderWidth: 1,
    borderColor: 'silver',
    marginHorizontal: wp('2%'),
  },
  selectedGlobalCode: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  defaultGlobalCodeText: {
    paddingLeft: '3%',
    fontSize: hp('1.8%'),
  },
  dropdownIconStyle: {
    height: hp('4.5%'),
    width: wp('7%'),
    resizeMode: 'contain',
  },
  TextContainer: {
    justifyContent: 'space-between',
    height: hp('15%'),
    width: wp('85%'),

    borderWidth: 1.2,
    marginHorizontal: wp('2%'),
    borderColor: 'silver',
    marginTop: '3%',
    alignSelf: 'flex-start',
  },
  TextStyle: {
    textAlign: 'justify',
    fontSize: hp('1.9%'),
    height: hp('15%'),
    padding: '3%',
  },
  varcharContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4.5%'),
    width: wp('85%'),
    alignSelf: 'flex-start',
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: wp('2%'),
  },
  varcharStyle: {
    fontSize: hp('1.5%'),
    paddingLeft: wp('2%'),
    height: hp('4.5%'),
    width: wp('85%'),
  },
  IntegerMainContainer: {
    marginBottom: hp('1%'),
    zIndex: Platform.OS === 'ios' ? -8 : -8,
  },

  IntegerInputContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4%'),
    width: wp('85%'),
    alignSelf: 'flex-start',
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,

    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: wp('2%'),
  },
  IntegerInputStyle: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('83%'),
    height: hp('4.5%'),
  },
  MoneyInputContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hp('4.5%'),
    width: wp('85%'),
    alignSelf: 'flex-start',
    borderColor: '#ccc',
    marginTop: hp('0.5%'),
    borderWidth: 1.2,

    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: wp('2%'),
  },
  MoneyInputstyle: {
    fontSize: hp('1.5%'),
    marginHorizontal: wp('1%'),
    width: wp('85%'),
    height: hp('4.5%'),
    paddingLeft: wp('1%'),
  },
  cancelButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    height: hp('8%'),
    width: wp('85%'),

    alignSelf: 'center',
    alignItems: 'center',
  },
  onPressCancel: {
    height: hp('5%'),
    width: wp('25%'),
    flexDirection: 'row',
    backgroundColor: '#6C757D',
    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: 6,
  },
  cancelText: {
    fontSize: hp('2%'),
    marginLeft: '4%',
    marginBottom: '3%',
    backgroundColor: 'transparent',
    color: '#FFFFFF',
  },
  onPressSubmit: {
    height: hp('5%'),
    width: wp('25%'),
    flexDirection: 'row',
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: wp('10%'),
    borderRadius: 6,
  },
  submitText: {
    fontSize: hp('2%'),

    marginBottom: '3%',
    backgroundColor: 'transparent',
    color: '#FFFFFF',
  },
  loaderStyle: {
    width: '100%',
    height: '100%',
    backgroundColor: 'red',
  },
  mainView: {
    flex: 1,
    margin: '2%',
    backgroundColor: '#fff',
  },
  colounmStyle: {
    marginBottom: hp('1%'),
    alignItems: 'center',
  },
  agendaImage: {
    alignSelf: 'center',
    height: hp('2%'),
    width: wp('2%'),
    resizeMode: 'contain',
    marginLeft: wp('1%'),
    marginBottom: hp('1%'),
  },
  colounmStyle2: { marginLeft: wp('2%'), flexDirection: 'row' },
});
