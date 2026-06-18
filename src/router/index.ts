import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import MemberLayout from '@/layouts/MemberLayout.vue'
import LoginView from '@/views/LoginView.vue'
import SmsLoginView from '@/views/SmsLoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import SmsRegisterView from '@/views/SmsRegisterView.vue'
import DashboardView from '@/views/DashboardView.vue'
import ProfileView from '@/views/ProfileView.vue'
import SecurityView from '@/views/SecurityView.vue'
import AddressView from '@/views/AddressView.vue'
import CheckinView from '@/views/CheckinView.vue'
import NoticesView from '@/views/NoticesView.vue'
import LoginHistoryView from '@/views/LoginHistoryView.vue'
import InviteRecordsView from '@/views/InviteRecordsView.vue'
import PointsView from '@/views/PointsView.vue'
import FeedbackView from '@/views/FeedbackView.vue'
import TokensView from '@/views/TokensView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { public: true },
  },
  {
    path: '/login/sms',
    name: 'smsLogin',
    component: SmsLoginView,
    meta: { public: true },
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterView,
    meta: { public: true },
  },
  {
    path: '/register/sms',
    name: 'smsRegister',
    component: SmsRegisterView,
    meta: { public: true },
  },
  {
    path: '/',
    component: MemberLayout,
    children: [
      { path: '', name: 'dashboard', component: DashboardView },
      { path: 'profile', name: 'profile', component: ProfileView },
      { path: 'security', name: 'security', component: SecurityView },
      { path: 'addresses', name: 'addresses', component: AddressView },
      { path: 'checkin', name: 'checkin', component: CheckinView },
      { path: 'notices', name: 'notices', component: NoticesView },
      { path: 'login-history', name: 'loginHistory', component: LoginHistoryView },
      { path: 'invites', name: 'invites', component: InviteRecordsView },
      { path: 'points', name: 'points', component: PointsView },
      { path: 'feedback', name: 'feedback', component: FeedbackView },
      { path: 'tokens', name: 'tokens', component: TokensView },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const token = localStorage.getItem('member_token')
  if (!to.meta.public && !token) {
    return '/login'
  }
  if (to.meta.public && token) {
    return '/'
  }
  return true
})

export default router
