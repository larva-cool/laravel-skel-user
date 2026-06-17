<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  Bell,
  CalendarCheck,
  Gift,
  History,
  Home,
  LockKeyhole,
  MapPin,
  MessageSquare,
  Monitor,
  ShieldCheck,
  Star,
  UserRound,
} from 'lucide-vue-next'

const route = useRoute()

const menuItems = [
  { path: '/', label: '会员首页', icon: Home },
  { path: '/profile', label: '个人资料', icon: UserRound },
  { path: '/security', label: '账户安全', icon: ShieldCheck },
  { path: '/addresses', label: '收货地址', icon: MapPin },
  { path: '/checkin', label: '签到中心', icon: CalendarCheck },
  { path: '/notices', label: '通知公告', icon: Bell },
  { path: '/login-history', label: '登录历史', icon: History },
  { path: '/tokens', label: '已登录设备', icon: Monitor },
  { path: '/invites', label: '邀请记录', icon: Gift },
  { path: '/points', label: '积分记录', icon: Star },
  { path: '/feedback', label: '反馈中心', icon: MessageSquare },
]

const activePath = computed(() => route.path)
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <LockKeyhole :size="24" />
      <div>
        <strong>会员中心</strong>
        <span>User Center</span>
      </div>
    </div>

    <nav class="menu">
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="menu-item"
        :class="{ active: activePath === item.path }"
      >
        <component :is="item.icon" :size="18" />
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<style scoped lang="scss">
.sidebar {
  width: 248px;
  min-height: 100vh;
  padding: 22px 16px;
  color: #fff;
  background: linear-gradient(180deg, #0f2f75 0%, #10245b 58%, #0f172a 100%);
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  margin-bottom: 18px;

  strong,
  span {
    display: block;
  }

  span {
    margin-top: 2px;
    color: rgb(255 255 255 / 62%);
    font-size: 12px;
  }
}

.menu {
  display: grid;
  gap: 6px;
}

.menu-item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px 14px;
  border-radius: 12px;
  color: rgb(255 255 255 / 72%);
  transition: 0.18s ease;

  &:hover,
  &.active {
    color: #fff;
    background: rgb(255 255 255 / 14%);
  }
}

@media (max-width: 900px) {
  .sidebar {
    width: 100%;
    min-height: auto;
    border-radius: 0 0 20px 20px;
  }

  .menu {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
