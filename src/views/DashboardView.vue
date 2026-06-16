<script setup lang="ts">
import { Bell, CalendarCheck, MapPin, ShieldCheck, Star, UserRound } from 'lucide-vue-next'

const metrics = [
  { label: '当前积分', value: '12,860', desc: '本月新增 320', icon: Star },
  { label: '连续签到', value: '7 天', desc: '今日尚未签到', icon: CalendarCheck },
  { label: '未读通知', value: '4 条', desc: '含 1 条公告', icon: Bell },
  { label: '收货地址', value: '3 个', desc: '默认地址已设置', icon: MapPin },
]

const shortcuts = [
  { label: '完善资料', path: '/profile', icon: UserRound },
  { label: '账户安全', path: '/security', icon: ShieldCheck },
  { label: '立即签到', path: '/checkin', icon: CalendarCheck },
  { label: '查看积分', path: '/points', icon: Star },
]

const notices = ['会员等级权益将于本周更新', '6 月积分兑换活动已开启', '检测到一次新设备登录']
</script>

<template>
  <div class="page-shell">
    <section class="hero-card">
      <div>
        <p class="eyebrow">WELCOME BACK</p>
        <h1>欢迎回来，开始管理你的会员账户</h1>
        <p>集中查看资料、安全、签到、通知、邀请和积分动态。</p>
      </div>
      <el-button type="primary" size="large" @click="$router.push('/checkin')">今日签到</el-button>
    </section>

    <section class="metric-grid">
      <el-card v-for="item in metrics" :key="item.label" class="content-card metric-card">
        <component :is="item.icon" :size="24" />
        <div>
          <span>{{ item.label }}</span>
          <strong>{{ item.value }}</strong>
          <p>{{ item.desc }}</p>
        </div>
      </el-card>
    </section>

    <section class="dashboard-grid">
      <el-card class="content-card">
        <template #header>快捷入口</template>
        <div class="shortcut-grid">
          <button v-for="item in shortcuts" :key="item.path" class="shortcut" @click="$router.push(item.path)">
            <component :is="item.icon" :size="20" />
            {{ item.label }}
          </button>
        </div>
      </el-card>

      <el-card class="content-card">
        <template #header>最新通知</template>
        <ul class="notice-list">
          <li v-for="notice in notices" :key="notice">
            <span>{{ notice }}</span>
            <el-tag size="small" type="info">未读</el-tag>
          </li>
        </ul>
      </el-card>
    </section>
  </div>
</template>

<style scoped lang="scss">
.hero-card {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: center;
  padding: 34px;
  border-radius: 24px;
  color: #fff;
  background: linear-gradient(135deg, #1d4ed8, #0f766e);
  box-shadow: var(--app-shadow);

  h1 {
    margin: 6px 0 10px;
    font-size: 30px;
  }

  p {
    margin: 0;
    color: rgb(255 255 255 / 78%);
  }
}

.eyebrow {
  font-size: 12px;
  letter-spacing: 0.18em;
}

.metric-grid,
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.metric-card :deep(.el-card__body) {
  display: flex;
  gap: 14px;
  align-items: flex-start;

  svg {
    color: var(--app-primary);
  }

  span,
  p {
    color: var(--app-muted);
  }

  strong {
    display: block;
    margin: 8px 0 4px;
    font-size: 26px;
  }

  p {
    margin: 0;
  }
}

.dashboard-grid {
  grid-template-columns: 1.2fr 1fr;
}

.shortcut-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.shortcut {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 16px;
  border: 1px solid var(--app-border);
  border-radius: 14px;
  background: #fff;
  cursor: pointer;
  transition: 0.18s ease;

  &:hover {
    border-color: var(--app-primary);
    color: var(--app-primary);
  }
}

.notice-list {
  display: grid;
  gap: 14px;
  padding: 0;
  margin: 0;
  list-style: none;

  li {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }
}

@media (max-width: 1000px) {
  .metric-grid,
  .dashboard-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .hero-card,
  .metric-grid,
  .dashboard-grid,
  .shortcut-grid {
    grid-template-columns: 1fr;
  }

  .hero-card {
    display: grid;
  }
}
</style>
