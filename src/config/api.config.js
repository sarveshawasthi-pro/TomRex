//const API_URL="https://tomcloudapitest.azurewebsites.net"
//Local
//const API_URL="http://92.204.135.120:8099"

// import {NOTIFICATION_INTERVAL_IN_SECONDS} from '@env';
import { AppStorage } from "../services/async-storage";
export const API_ENDPOINTS = {
  LOGIN: "/AuthAPI/UserLogin",
  CHANGEUSERPASSWORD: "/AuthAPI/ChangeUserPassword",
  GETHELPFULLINKS: "/TomAPI/GetHelpfulLinks",
  GETRESOURCELIBRARIES: "/TomAPI/GetResourceLibraries",
  DOWNLOADRESOURCELIBRARY: "/TomAPI/DownloadResourceLibrary",
  GETACCOUNTSUMMARIES: "/TomAPI/GetAccountSummaries", //home-account-summary
  GETTODAYAGENDAS: "/TomAPI/GetTodaysAgendas", //home-agenda
  GETCLIENTTASKS: "/TomAPI/GetClientTasks", //home-reminder
  GETNOTIFICATIONS: "/TomAPI/GetNotifications",
  GETCLIENTLEAVEWITHSCHEDULES: "/TomAPI/GetClientLeaveWithSchedules", //home-agendaLeaveSchd
  //home-recentActi
  GETCLIENTRESIDENTFINANCIALACCOUNTDETAILS:
    "/TomAPI/GetClientResidentFinancialAccountDetails",
  UPDATECLIENTTASK: "/TomAPI/UpdateClientTask",
  UPDATEACKNOWLEDGES: "/TomAPI/UpdateAcknowledges",
  GETGLOBALCODES: "/TomAPI/GetGlobalCodes",
  GETVEHICLEDETAILS: "/TomAPI/GetVehicleDetails",
  GETDRIVERDETAILS: "/TomAPI/GetDriverDetails",
  GETCLIENTRESIDENTFINANCIALACCOUNTS:
    "/TomAPI/GetClientResidentFinancialAccounts",
  GETAGENDAFORDATERANGE: "/TomAPI/GetAgendaForDateRange",
  GETAUDITDETAILS: "/TomAPI/GetAuditDetails",
  VALIDATEAGENDA: "/TomAPI/ValidateAgenda",
  GETALLOWABLELEAVES: "/TomAPI/GetAllowableLeaveDetails",
  GETDESTINATIONS: "/TomAPI/GetDestinations",
  GETLEAVEVALIDATIONCRITERIA: "/TomAPI/GetLeaveValidationCriteria",
  GETSCHEDULEPHASERESTRICTIONCRITERIAS:
    "/TomAPI/GetSchedulePhaseRestictionCriterias",
  GETVALIDATIONCOPYAGENDA: "/TomAPI/ValidateCopyAgenda",
  GETCLIENTMEETINGDETAIL: "/TomAPI/GetClientMeetingsDetail", //home-agenda-meetingClient
  GETTREATMENTGROUPDETAIL: "/TomAPI/GetTreatmentGroupDetail", //home-agenda-TreatementGroup
  POSTINSERTMODIFYAGENDA: "/TomAPI/InsertModifyAgenda",
  GETSTAFFLOGIN: "/AuthAPI/StaffLogin",
  GETFACEID: "/TomAPI/GetFaceId",
  GETCLIENTLOCATIONDETAILS: "/TomAPI/GetclientLocationDetails",
  VALIDATEANDINSERTLOCATIONDETAILS: "/TomAPI/ValidateAndInsertLocationDetails",
  INSERTCLIENTIMAGE: "/TomAPI/InsertClientImage",
  GETKIOSKANNOUNCEMENTS: "/TomAPI/GetAnnouncementDetails", //home-announcements
  GETPOSITIVEINCIDENTS: "/TomAPI/GetPositiveIncidents", //done
  GETKIOSKMESSAGINGGROUPS: "/TomAPI/GetKioskMessagingGroups", //done
  GETKIOSKMESSAGES: "/TomAPI/GetKioskMessages", //done
  INSERTKIOSKMESSAGINGCLIENT: "/TomAPI/InsertKioskMessagingClient", //done
  GETSOURCE: "/TomAPI/GetSource",
  ERRORLOG: "/CommonAPI/ErrorLog",
  LOGOUT: "/AuthAPI/LogoutUser",
  GETDESTINATIONADDRESS: "/TomAPI/GetDestinationAddress",
  INSERTAGENDACHECK: "/TomAPI/InsertAgendaCheck",
  COMMUNITYACCOUNTSUMMARY: "/TomAPI/GetCommunityAccountSummaries",
  COMMUNITYACCOUNTDETAIL: "/TomAPI/GetClientCommunityFinancialAccountDetails",
  UPDATEPAYMENTDETAILS: "/TomAPI/UpdatePaymentMethod",
  GETCUSTOMERVAULT: "/TomAPI/GetCustomerVault",
  GETPAYMENTDETAILS: "/TomAPI/GetClientTransactionDetails",
  GETPAYMENTMETHODS: "/TomAPI/GetClientPaymentMethods",
  DELETEPAYMENTMETHOD: "/TomAPI/DeletePaymentMethod",
  ADDPAYMENTMETHOD: "/TomAPI/AddPaymentMethod",
  // GETGLOBALCODES:'/TomAPI/GetGlobalCodes',
  GETPAYMENTBALANCES: "/TomAPI/GetClientPaymentBalances",
  MAKEPAYMENT: "/TomAPI/MakePayment",
  SAVELOCATION: "/TomAPI/SaveLocationInformation",
  NEWSAVELOCATION: "/TomAPI/SaveLocationInformationNewVersion",
  SETLOCATIONPERMISSION: "/TomAPI/SetLocationPermission",
  GETCONTRACTS: "/TomAPI/GetClientContracts",
  GETCONTRACTDETAILS: "/TomAPI/GetClientContractGoals",
  GETCONTRACTGOALACTIONS: "/TomAPI/GetClientContractGoalActions",
  GETCLIENTSURVEYS: "/TomAPI/GetKioskClientSurveys",
  GETSURVEYFORMDETAILS: "/TomAPI/GetSurveyFieldDetails",
  SUBMITSURVEYFORM: "/TomAPI/InsertSurveyFormData",
  GETCLIENTLOCATIONSTATUS: "/TomAPI/GetClientLocationStatus",
  GETACTIVESANCTIONS: "/TomAPI/GetActiveSanctions",
};
export const getApiUrl = async (key) => {
  let urlDetail = await AppStorage.getApi_Url();
  const API_URL = urlDetail.apiUrl;
  return API_URL + API_ENDPOINTS[key];
};
// export const APP_URLS = {
//   API_URL,
// };
export const source = "";
// export const NotificationIntervalTime = NOTIFICATION_INTERVAL_IN_SECONDS;
