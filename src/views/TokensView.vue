<script setup lang="ts">
import { getTokens, revokeToken, type TokenItem } from '@/api/tokens'
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'

const rows = ref<TokenItem[]>([])
const loading = ref(false)

const pagination = reactive({
  currentPage: 1,
  pageSize: 15,
  total: 0,
})

async function fetchTokens() {
  loading.value = true
  try {
    const response = await getTokens({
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
  fetchTokens()
}

function handleSizeChange(pageSize: number) {
  pagination.pageSize = pageSize
  pagination.currentPage = 1
  fetchTokens()
}

async function handleRevoke(token: TokenItem) {
  try {
    await ElMessageBox.confirm(
      `确定要撤销"${token.name}"的登录吗？撤销后该设备将无法继续访问您的账户。`,
      '撤销登录',
      {
        confirmButtonText: '确定撤销',
        cancelButtonText: '取消',
        type: 'warning',
      },
    )

    await revokeToken(token.id)
    ElMessage.success('撤销成功')
    await fetchTokens()
  } catch (error: unknown) {
    if (error !== 'cancel') {
      ElMessage.error((error as Error).message || '撤销失败')
    }
  }
}

onMounted(() => {
  fetchTokens()
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">已登录设备</h1>
      <p class="page-description">查看和管理当前账号的所有登录令牌，可撤销指定设备的登录权限。</p>
    </div>

    <el-card class="content-card">
      <el-table v-loading="loading" :data="rows" empty-text="暂无登录设备">
        <el-table-column label="设备名称" min-width="160">
          <template #default="{ row }">
            <div class="device-name">
              <span>{{ row.name }}</span>
              <el-tag v-if="row.is_current" type="success" size="small">当前设备</el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="device" label="设备类型" width="120" />
        <el-table-column prop="platform" label="操作系统" width="120" />
        <el-table-column prop="browser" label="浏览器" width="120" />
        <el-table-column prop="ip" label="IP地址" width="140" />
        <el-table-column prop="last_used_at" label="最后使用时间" width="180" />
        <el-table-column prop="created_at" label="创建时间" width="180" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="!row.is_current"
              type="danger"
              link
              size="small"
              @click="handleRevoke(row)"
            >
              撤销
            </el-button>
            <span v-else class="current-token-text">当前</span>
          </template>
        </el-table-column>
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
.device-name {
  display: flex;
  align-items: center;
  gap: 8px;
}

.current-token-text {
  color: var(--el-text-color-secondary);
  font-size: 13px;
}

.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
}
</style>
