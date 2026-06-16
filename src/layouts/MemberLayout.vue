<script setup lang="ts">
import { Bell, LogOut, UserRound } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import SidebarNav from '@/components/layout/SidebarNav.vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const appName = import.meta.env.VITE_APP_NAME || '会员中心'

async function handleLogout() {
  await authStore.logout()
  router.replace('/login')
}
</script>

<template>
  <div class="member-layout">
    <SidebarNav />

    <main class="main-panel">
      <header class="topbar">
        <div>
          <strong>{{ appName }}</strong>
          <span>统一管理资料、安全、积分与消息</span>
        </div>
        <div class="topbar-actions">
          <el-button circle>
            <Bell :size="18" />
          </el-button>
          <el-dropdown>
            <el-button class="user-button">
              <UserRound :size="18" />
              {{ authStore.user?.name || authStore.user?.username || '会员用户' }}
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="router.push('/profile')">个人资料</el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">
                  <LogOut :size="16" />
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <section class="content-area">
        <router-view />
      </section>
    </main>
  </div>
</template>

<style scoped lang="scss">
.member-layout {
  display: flex;
  min-height: 100vh;
}

.main-panel {
  flex: 1;
  min-width: 0;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 72px;
  padding: 0 28px;
  background: rgb(245 247 251 / 86%);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--app-border);

  strong,
  span {
    display: block;
  }

  span {
    margin-top: 4px;
    color: var(--app-muted);
    font-size: 13px;
  }
}

.topbar-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.user-button {
  display: inline-flex;
  gap: 8px;
  align-items: center;
}

.content-area {
  padding: 28px;
}

@media (max-width: 900px) {
  .member-layout {
    display: block;
  }

  .topbar {
    position: static;
    padding: 18px;
    align-items: flex-start;
    gap: 12px;
  }

  .content-area {
    padding: 18px;
  }
}
</style>
