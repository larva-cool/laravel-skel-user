<script setup lang="ts">
import { ElMessage } from 'element-plus'

const inviteLink = 'https://example.com/register?invite=MEMBER2026'
const rows = [
  { nickname: '新用户 A', joinedAt: '2026-06-12', rewardPoints: 100, status: '已结算' },
  { nickname: '新用户 B', joinedAt: '2026-06-10', rewardPoints: 100, status: '待结算' },
]

async function copyLink() {
  await navigator.clipboard.writeText(inviteLink)
  ElMessage.success('邀请链接已复制')
}
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">邀请记录</h1>
      <p class="page-description">分享邀请码，查看邀请用户和奖励状态。</p>
    </div>

    <el-card class="content-card invite-card">
      <div>
        <span>我的邀请码</span>
        <strong>MEMBER2026</strong>
        <p>{{ inviteLink }}</p>
      </div>
      <el-button type="primary" @click="copyLink">复制邀请链接</el-button>
    </el-card>

    <el-card class="content-card">
      <template #header>邀请明细</template>
      <el-table :data="rows">
        <el-table-column prop="nickname" label="受邀用户" />
        <el-table-column prop="joinedAt" label="注册时间" />
        <el-table-column prop="rewardPoints" label="奖励积分" />
        <el-table-column prop="status" label="状态" />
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
