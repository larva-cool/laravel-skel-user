<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { LoginHistoryItem } from '@/api/history'

const rows = ref<LoginHistoryItem[]>([
  {
    id: 10000010,
    ip: '222.135.231.215',
    user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/149.0.0.0 Safari/537.36',
    address: '中国 山东 济南 370100',
    browser: 'Chrome',
    login_at: '2026-06-16 16:16:46',
  },
  {
    id: 10000009,
    ip: '222.135.231.215',
    user_agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Trae/1.107.1 Chrome/142.0.7444.235',
    address: '中国 山东 济南 370100',
    browser: 'Chrome',
    login_at: '2026-06-16 16:07:30',
  },
])

const pagination = reactive({
  currentPage: 1,
  pageSize: 15,
  total: 4,
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">登录历史</h1>
      <p class="page-description">查看账号登录浏览器、IP、地址和登录时间。</p>
    </div>

    <el-card class="content-card">
      <el-table :data="rows">
        <el-table-column prop="login_at" label="登录时间" width="180" />
        <el-table-column prop="ip" label="IP" width="150" />
        <el-table-column prop="browser" label="浏览器" width="120" />
        <el-table-column prop="address" label="登录地址" min-width="180" />
        <el-table-column prop="user_agent" label="User Agent" min-width="320" show-overflow-tooltip />
      </el-table>

      <div class="pagination-bar">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          layout="total, prev, pager, next, sizes"
          :total="pagination.total"
          :page-sizes="[15, 30, 50, 100]"
        />
      </div>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
}
</style>
