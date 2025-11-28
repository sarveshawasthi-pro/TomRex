import React from "react";
import {
  View,
  SafeAreaView,
  Text,
  FlatList,
  Image,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { createFilter } from "react-native-search-filter";
import SearchBar from "react-native-dynamic-search-bar";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";
import { styles } from "../../assets/global-css/financial";
import { apiService } from "../../services/api.service";
import { AppStorage } from "../../services/async-storage";
import FormatDateTime from "../../shared/components/functional/date-time-formatter";
import { Card } from "react-native-elements";
import { CheckBox } from "react-native-elements";
import ApiLoader from "../../shared/components/ui/api-loader";

const KEYS_TO_FILTERS = ["TaskDescription", "Comments", "DueDate", "CreatedBy"];
class Completed extends React.Component {
  constructor() {
    super();
    this.state = {
      remindersclienttasks: [],
      remindersclienttasksArr: [],
      IsStaffLogin: "",
      StaffUserName: "",
      isLoading: false,
      limit: 3,
      page: 1,
      loadMore: false,
      paginationEnabled: true,
      emptyField: "",
      ClientId: "",
    };
  }
  InitialCall = async () => {
    let respoStorage = await AppStorage.getToken();
    let data = respoStorage.data;
    this.setState({
      ClientId: respoStorage.data.ClientId,
      IsStaffLogin: data.IsStaffLogin,
      StaffUserName: data.IsStaffLogin,
    });
    this.GetClientTasks();
  };
  componentDidMount = async () => {
    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        (this.state.emptyField = ""), (this.state.paginationEnabled = true);
        this.InitialCall();
      }
    );
  };

  componentWillUnmount() {
    this.focusListener();
  }

  GetClientTasks = async () => {
    this.state.page = 1;
    this.state.remindersclienttasksArr = [];
    this.toggleLoader(true);
    let data = {
      ClientId: this.state.ClientId,
      Id: -1,
      Completed: "Y",
      DueDate: "",
    };
    apiService.post("GETCLIENTTASKS", data).then(
      (response) => {
        if (response.status == 200) {
          this.setState({
            remindersclienttasks: response.data.ClientTasks,
          });
          if (this.state.remindersclienttasks) {
            for (var i = 0; i < this.state.remindersclienttasks.length; i++) {
              this.state.remindersclienttasks[i].checked = false;
            }
            if (this.state.remindersclienttasks !== null) {
              this.paginate(
                this.state.remindersclienttasks,
                this.state.page,
                this.state.limit
              );
            }
          }
          this.toggleLoader(false);
        }
      },
      (error) => {
        this.toggleLoader(false);
        if (error) {
          if (error == "Unauthorized access") {
            Alert.alert("Warning!", "Session expired. Please login again", [
              {
                text: "OK",
                onPress: () => this.props.navigation.navigate("Login"),
              },
            ]);
          } else {
            Alert.alert("Warning!", error, [
              {
                text: "OK",
              },
            ]);
          }
        }
      }
    );
  };

  toggleLoader = (loading) => {
    this.setState({
      isLoading: loading,
    });
  };

  filterList = () => {
    if (this.state.remindersclienttasks !== null) {
      this.setState({
        search: "",
        remindersclienttasksArr: this.state.remindersclienttasks,
      });
    }
  };

  searchUpdated(term) {
    this.setState({ emptyField: term });
    if (term == "") {
      this.setState({ paginationEnabled: true });
    } else {
      this.setState({ paginationEnabled: false });
    }
    if (this.state.remindersclienttasks !== null) {
      this.setState({
        remindersclienttasksArr: this.state.remindersclienttasks.filter(
          createFilter(term, KEYS_TO_FILTERS)
        ),
      });
    }
  }

  actionCompletedCheckbox = (status) => {
    let completedStatus;
    if (status.Completed == "Y") {
      completedStatus = "N";
    }
    let data = { Id: status.Id, Completed: completedStatus };
    if (this.state.IsStaffLogin) {
      data.ModifyBy = this.state.StaffUserName;
    }
    apiService.post("UPDATECLIENTTASK", data).then(
      (response) => {
        if (response.status == 200) {
          this.GetClientTasks();
        }
      },
      (error) => {
        this.toggleLoader(false);
        if (error) {
          if (error == "Unauthorized access") {
            Alert.alert("Warning!", "Session expired. Please login again", [
              {
                text: "OK",
                onPress: () => this.props.navigation.navigate("Login"),
              },
            ]);
          } else {
            Alert.alert("Warning!", error, [
              {
                text: "OK",
              },
            ]);
          }
        }
      }
    );
  };

  onScrollHandler = () => {
    this.paginate(
      this.state.remindersclienttasks,
      this.state.page,
      this.state.limit
    );
  };

  paginate = (array, page_size, page_number) => {
    let loadMoreData = [];
    loadMoreData = array.slice(
      (page_size - 1) * page_number,
      page_number * page_size
    );
    if (loadMoreData.length !== 0) {
      this.state.remindersclienttasksArr.push(...loadMoreData);
      this.setState({ page: this.state.page + 1, loadMore: false });
    } else {
      this.setState({ loadMore: false });
    }
  };

  _renderFooter = () => {
    if (!this.state.loadMore) return null;
    else {
      return (
        <View style={{ width: "100%", height: "100%" }}>
          <ActivityIndicator animating size="large" color="#0288d5" />
        </View>
      );
    }
  };

  onRefresh = () => {
    this.setState({ isRefreshing: true });
    if (this.state.remindersclienttasksArr?.length !== 0) {
      this.componentDidMount();
      this.setState({ isRefreshing: false });
    } else {
      this.setState({ isRefreshing: false });
    }
  };

  render() {
    const { isLoading, remindersclienttasksArr, paginationEnabled } =
      this.state;
    return (
      <SafeAreaView style={styles.mainContainer}>
        <ApiLoader visibility={isLoading} loadingColor={"#80CBC4"} />
        <View elevation={1} style={styles.innerMainView}>
          <View style={styles.accountsView}>
            <Text style={styles.accountsText}>Reminders</Text>
          </View>
          <View style={styles.viewSerachBar}>
            <SearchBar
              style={styles.serachBarStyle}
              fontColor="lightgray"
              fontSize={hp("2%")}
              iconColor="#c6c6c6"
              shadowColor="#282828"
              cancelIconColor="#c6c6c6"
              placeholder="Search"
              searchIconImageStyle={{ height: hp("2%") }}
              onChangeText={(text) => this.searchUpdated(text)}
              onClearPress={() => this.filterList()}
              value={
                this.state.emptyField !== "" ? this.state.emptyField : null
              }
            />
          </View>
        </View>
        <View style={styles.innerContainer}>
          {remindersclienttasksArr?.length != 0 ? (
            <View>
              <FlatList
                data={remindersclienttasksArr}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <View style={styles.listItemContainer}>
                    <Card>
                      <View style={styles.viewAccountType}>
                        <Text style={styles.textAccountType}>Description</Text>
                        <Text style={styles.textAccountType}>
                          {item.TaskDescription}
                        </Text>
                      </View>
                      <View style={styles.viewAccountType}>
                        <Text style={styles.textAccountType}>Comments</Text>
                        <Text style={styles.textAccountType}>
                          {item.Comments}
                        </Text>
                      </View>
                      <View style={styles.viewAccountType}>
                        <Text style={styles.textAccountType}>Due Date</Text>
                        <Text style={styles.textAccountType}>
                          <FormatDateTime
                            date={item.DueDate}
                            format="MM/DD/YYYY"
                          />
                        </Text>
                      </View>
                      <View style={styles.viewAccountType}>
                        <Text style={styles.textAccountType}>Created By</Text>
                        <Text style={styles.textAccountType}>
                          {item.CreatedBy}
                        </Text>
                      </View>
                      <View style={styles.viewActionType}>
                        <Text style={styles.textActionType}>
                          Mark Incomplete
                        </Text>
                        <View style={styles.viewCheckBox}>
                          <CheckBox
                            containerStyle={styles.checboxContainerSty}
                            key={item.Id}
                            checked={true}
                            checkedIcon={
                              <Image
                                source={require("../../assets/images/check.png")}
                                style={styles.checboxIcon}
                              />
                            }
                            onPress={() => this.actionCompletedCheckbox(item)}
                          />
                        </View>
                      </View>
                    </Card>
                  </View>
                )}
                onEndReached={paginationEnabled ? this.onScrollHandler : null}
                ListFooterComponent={this._renderFooter}
                onEndReachedThreshold={0.5}
                refreshControl={
                  <RefreshControl
                    refreshing={this.state.isRefreshing}
                    onRefresh={this.onRefresh}
                  />
                }
              ></FlatList>
            </View>
          ) : (
            <View style={styles.emptyDataView}>
              <Text style={styles.listItemText}>
                There are no reminders to display
              </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }
}
export default Completed;
