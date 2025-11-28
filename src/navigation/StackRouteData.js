// Navigation imports
import DrawerNavigator from './DrawerNavigator';

// Account imports
import Login from '../containers/account/login';
import ChangePassword from '../containers/account/ChangePassword';

// Splash screen
import SplashScreen from '../containers/splashscreen/splashscreen';

// Messages imports
import MessageSideBar from '../containers/messages/messagesidebar';
import Messagesbody from '../containers/messages/messagesbody';

// Home imports
import Home from '../containers/home/index';
import PositiveIncident from '../containers/home/positiveincidents';
import RecentActivity from '../containers/home/recentactivities';
import Reminders from '../containers/home/reminders';

// Agenda imports
import AddAgenda from '../containers/agenda/add-agenda';
import ClientAllowLeaves from '../containers/agenda/clientallow-leaves';

// Notifications imports
import ReminderNotifications from '../containers/notifications/reminder-notifications';

// Financial imports
import AccountDetail from '../containers/financial/account-detail';
import CommunityInactiveAccounts from '../containers/financial/community-financial-Inactive';
import CommunityActiveAccounts from '../containers/financial/community-financials-active';
import CommunityFinancialDetail from '../containers/financial/community-financial-detail';
import AddedCards from '../containers/financial/added-cards';
import TransactionDetails from '../containers/financial/community-payments/transactionDetails';
import Cards from '../containers/financial/community-payments/cards';
import MakePayment from '../containers/financial/community-payments/make-payment';
import CommunityTabLayout from '../containers/financial/community-tab-layout';
import AddPayment from '../containers/financial/AddPayment';

// Contracts imports
import ContractDetails from '../containers/Contracts/contract-details';
import Contracts from '../containers/Contracts/contracts';

// Surveys imports
import SurveyDetailForm from '../containers/surveys/survey-detail-form';
import Survey from '../containers/surveys/survey';

// Helpful links
import HelpfulLink from '../containers/helpfullink/helpfullink';

// Screen constants
import {
  ACCOUNTDETAIL_SCREEN,
  ADDAGENDA_SCREEN,
  ADDEDCARDS_SCREEN,
  ADD_PAYMENT,
  CARDS_SCREEN,
  CHANGE_PASSWORD,
  CLIENTALLOWLEAVES_SCREEN,
  COMMUNITYACTIVEACCOUNTS_SCREEN,
  COMMUNITYFINANCIALDETAIL_SCREEN,
  COMMUNITYFINANCIALTABS_SCREEN,
  COMMUNITYINACTIVEACCOUNTS_SCREEN,
  CONTRACTDETAIL_SCREEN,
  CONTRACTS_SCREEN,
  DRAWER_SCREEN,
  HELPFULLINK_SCREEN,
  HOMEREMINDER_SCREEN,
  HOME_SCREEN,
  LOGIN_SCREEN,
  MAKEPAYMENT_SCREEN,
  MESSAGES_BODY,
  MESSAGE_SIDEBAR,
  POSITIVEINCIDENT_SCREEN,
  RECENTACTIVITY_SCREEN,
  REMINDER_NOTIFICATIONS,
  SPLASH_SCREEN,
  SURVEYDETAILFORM_SCREEN,
  SURVEY_SCREEN,
  TRANSACTIONDETAILS_SCREEN,
} from './ScreenStringConstants';

export const StackRouteData = [
  // Authentication & Account
  {
    name: LOGIN_SCREEN,
    component: Login,
  },
  {
    name: CHANGE_PASSWORD,
    component: ChangePassword,
  },

  // Splash & Navigation
  {
    name: SPLASH_SCREEN,
    component: SplashScreen,
  },
  {
    name: DRAWER_SCREEN,
    component: DrawerNavigator,
  },

  // Messages
  {
    name: MESSAGE_SIDEBAR,
    component: MessageSideBar,
  },
  {
    name: MESSAGES_BODY,
    component: Messagesbody,
  },

  // Home & Activities
  {
    name: HOME_SCREEN,
    component: Home,
  },
  {
    name: POSITIVEINCIDENT_SCREEN,
    component: PositiveIncident,
  },
  {
    name: RECENTACTIVITY_SCREEN,
    component: RecentActivity,
  },
  {
    name: HOMEREMINDER_SCREEN,
    component: Reminders,
  },

  // Agenda
  {
    name: ADDAGENDA_SCREEN,
    component: AddAgenda,
  },
  {
    name: CLIENTALLOWLEAVES_SCREEN,
    component: ClientAllowLeaves,
  },

  // Notifications
  {
    name: REMINDER_NOTIFICATIONS,
    component: ReminderNotifications,
  },

  // Financial
  {
    name: ACCOUNTDETAIL_SCREEN,
    component: AccountDetail,
  },
  {
    name: COMMUNITYINACTIVEACCOUNTS_SCREEN,
    component: CommunityInactiveAccounts,
  },
  {
    name: COMMUNITYACTIVEACCOUNTS_SCREEN,
    component: CommunityActiveAccounts,
  },
  {
    name: COMMUNITYFINANCIALDETAIL_SCREEN,
    component: CommunityFinancialDetail,
  },
  {
    name: ADDEDCARDS_SCREEN,
    component: AddedCards,
  },
  {
    name: TRANSACTIONDETAILS_SCREEN,
    component: TransactionDetails,
  },
  {
    name: CARDS_SCREEN,
    component: Cards,
  },
  {
    name: MAKEPAYMENT_SCREEN,
    component: MakePayment,
  },
  {
    name: COMMUNITYFINANCIALTABS_SCREEN,
    component: CommunityTabLayout,
  },
  {
    name: ADD_PAYMENT,
    component: AddPayment,
  },

  // Contracts
  {
    name: CONTRACTDETAIL_SCREEN,
    component: ContractDetails,
  },
  {
    name: CONTRACTS_SCREEN,
    component: Contracts,
  },

  // Surveys
  {
    name: SURVEYDETAILFORM_SCREEN,
    component: SurveyDetailForm,
  },
  {
    name: SURVEY_SCREEN,
    component: Survey,
  },

  // Helpful Links
  {
    name: HELPFULLINK_SCREEN,
    component: HelpfulLink,
  },
];
