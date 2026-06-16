<script setup lang="ts">
import { ElMessage } from 'element-plus'

const items = [
  { title: '登录密码', desc: '建议定期修改密码，提高账户安全性', status: '已设置', type: 'success' },
  { title: '绑定手机号', desc: '用于登录验证和安全通知', status: '已绑定', type: 'success' },
  { title: '绑定邮箱', desc: '用于找回密码和接收重要通知', status: '待完善', type: 'warning' },
]

function handleAction(title: string) {
  ElMessage.info(`${title} 功能已预留，待接口接入`)
}
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">账户安全</h1>
      <p class="page-description">统一管理密码、手机号、邮箱等安全项。</p>
    </div>

    <el-card class="content-card">
      <div v-for="item in items" :key="item.title" class="security-item">
        <div>
          <strong>{{ item.title }}</strong>
          <p>{{ item.desc }}</p>
        </div>
        <div class="security-actions">
          <el-tag :type="item.type">{{ item.status }}</el-tag>
          <el-button @click="handleAction(item.title)">管理</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.security-item {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid var(--app-border);

  &:last-child {
    border-bottom: 0;
  }

  p {
    margin: 8px 0 0;
    color: var(--app-muted);
  }
}

.security-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}
</style>
