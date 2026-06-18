<script setup lang="ts">
import { getInviteRecords } from '@/api/user'
import { useAuthStore } from '@/stores/auth'
import type { InviteRecord } from '@/types/user'
import { ElMessage } from 'element-plus'
import { computed, onMounted, ref } from 'vue'

const authStore = useAuthStore()
const loading = ref(false)
const inviteRecords = ref<InviteRecord[]>([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

const inviteCode = computed(() => authStore.user?.invite_code || '')
const inviteLink = computed(() => {
  const baseUrl = window.location.origin
  return `${baseUrl}/register?invite_code=${inviteCode.value}`
})

const statusMap: Record<string, string> = {
  pending: '待结算',
  settled: '已结算',
  cancelled: '已取消',
}

async function fetchInviteRecords() {
  loading.value = true
  try {
    const response = await getInviteRecords({
      page: currentPage.value,
      per_page: pageSize.value,
    })
    inviteRecords.value = response.data
    total.value = response.total
  } catch (error) {
    console.error('获取邀请记录失败:', error)
    ElMessage.error('获取邀请记录失败')
  } finally {
    loading.value = false
  }
}

async function copyLink() {
  await navigator.clipboard.writeText(inviteLink.value)
  ElMessage.success('邀请链接已复制')
}

function formatDate(dateString: string) {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

onMounted(() => {
  fetchInviteRecords()
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">邀请记录</h1>
      <p class="page-description">分享邀请码，查看邀请用户和奖励状态。</p>
    </div>

    <el-card v-loading="loading" class="content-card invite-card">
      <div>
        <span>我的邀请码</span>
        <strong>{{ inviteCode }}</strong>
        <p>{{ inviteLink }}</p>
      </div>
      <el-button type="primary" @click="copyLink">复制邀请链接</el-button>
    </el-card>

    <el-card class="content-card">
      <template #header>邀请明细</template>
      <el-table v-loading="loading" :data="inviteRecords">
        <el-table-column prop="invited_user_name" label="受邀用户" />
        <el-table-column label="注册时间">
          <template #default="{ row }">
            {{ formatDate(row.created_at) }}
          </template>
        </el-table-column>
        <el-table-column prop="reward_points" label="奖励积分" />
        <el-table-column label="状态">
          <template #default="{ row }">
            {{ statusMap[row.status] || row.status }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.invite-card :deep(.el-card__body) {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: center;

  span,
  p {
    color: var(--app-muted);
  }

  strong {
    display: block;
    margin: 8px 0;
    font-size: 30px;
    color: var(--app-primary);
  }

  p {
    margin: 0;
  }
}
</style>
