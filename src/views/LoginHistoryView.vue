<script setup lang="ts">
import { getLoginHistory, type LoginHistoryItem } from '@/api/history'
import { onMounted, reactive, ref } from 'vue'

const rows = ref<LoginHistoryItem[]>([])
const loading = ref(false)

const pagination = reactive({
  currentPage: 1,
  pageSize: 15,
  total: 0,
})

async function fetchLoginHistory() {
  loading.value = true
  try {
    const response = await getLoginHistory({
      page: pagination.currentPage,
      per_page: pagination.pageSize,
    })
    rows.value = response.data
    pagination.currentPage = response.meta.current_page
    pagination.pageSize = response.meta.per_page
    pagination.total = response.meta.total
  } finally {
    loading.value = false
  }
}

function handleCurrentChange(page: number) {
  pagination.currentPage = page
  fetchLoginHistory()
}

function handleSizeChange(pageSize: number) {
  pagination.pageSize = pageSize
  pagination.currentPage = 1
  fetchLoginHistory()
}

onMounted(() => {
  fetchLoginHistory()
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">登录历史</h1>
      <p class="page-description">查看账号登录浏览器、IP、地址和登录时间。</p>
    </div>

    <el-card class="content-card">
      <el-table v-loading="loading" :data="rows" empty-text="暂无登录历史">
        <el-table-column prop="login_at" label="登录时间" width="180" />
        <el-table-column prop="ip" label="IP" width="150" />
        <el-table-column prop="browser" label="浏览器" width="120" />
        <el-table-column prop="address" label="登录地址" min-width="180" />
        <el-table-column prop="user_agent" label="User Agent" min-width="320" show-overflow-tooltip />
      </el-table>

      <div class="pagination-bar">
        <el-pagination
          :current-page="pagination.currentPage"
          :page-size="pagination.pageSize"
          layout="total, prev, pager, next, sizes"
          :total="pagination.total"
          :page-sizes="[15, 30, 50, 100]"
          @current-change="handleCurrentChange"
          @size-change="handleSizeChange"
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
