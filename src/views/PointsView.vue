<script setup lang="ts">
import { getPointsOverview, getPointsRecords, type PointsOverview, type PointsRecordItem } from '@/api/points'
import { onMounted, reactive, ref } from 'vue'

const loading = ref(false)
const overview = ref<PointsOverview | null>(null)
const records = ref<PointsRecordItem[]>([])

const pagination = reactive({
  currentPage: 1,
  pageSize: 15,
  total: 0,
})

async function fetchOverview() {
  try {
    const response = await getPointsOverview()
    overview.value = response.data
  } catch (error) {
    console.error('获取积分概概览失败:', error)
  }
}

async function fetchRecords() {
  loading.value = true
  try {
    const response = await getPointsRecords({
      page: pagination.currentPage,
      per_page: pagination.pageSize,
    })
    records.value = response.data
    pagination.currentPage = response.meta.current_page
    pagination.pageSize = response.meta.per_page
    pagination.total = response.meta.total
  } catch (error) {
    console.error('获取积分记录失败:', error)
  } finally {
    loading.value = false
  }
}

function handleCurrentChange(page: number) {
  pagination.currentPage = page
  fetchRecords()
}

function handleSizeChange(pageSize: number) {
  pagination.pageSize = pageSize
  pagination.currentPage = 1
  fetchRecords()
}

onMounted(() => {
  fetchOverview()
  fetchRecords()
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">积分记录</h1>
      <p class="page-description">查看积分余额、收入支出流水和来源说明。</p>
    </div>

    <section class="points-overview">
      <el-card class="content-card">
        <span>当前余额</span>
        <strong>{{ overview?.balance?.toLocaleString() || '-' }}</strong>
      </el-card>
      <el-card class="content-card">
        <span>累计收入</span>
        <strong>{{ overview?.income?.toLocaleString() || '-' }}</strong>
      </el-card>
      <el-card class="content-card">
        <span>累计支出</span>
        <strong>{{ overview?.expense?.toLocaleString() || '-' }}</strong>
      </el-card>
    </section>

    <el-card class="content-card">
      <template #header>积分流水</template>
      <el-table v-loading="loading" :data="records" empty-text="暂无积分记录">
        <el-table-column label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.type === 'income' ? 'success' : 'danger'">
              {{ row.type === 'income' ? '收入' : '支出' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="变动" width="120">
          <template #default="{ row }">
            <span :class="{ 'text-success': row.type === 'income', 'text-danger': row.type === 'expense' }">
              {{ row.type === 'income' ? '+' : '-' }}{{ Math.abs(row.points) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="source" label="来源" />
        <el-table-column prop="createdAt" label="时间" width="180" />
        <el-table-column label="余额" width="120">
          <template #default="{ row }">{{ row.balance.toLocaleString() }}</template>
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
.points-overview {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;

  span {
    color: var(--app-muted);
  }

  strong {
    display: block;
    margin-top: 10px;
    font-size: 30px;
    color: var(--app-primary);
  }
}

.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
}

.text-success {
  color: var(--el-color-success);
}

.text-danger {
  color: var(--el-color-danger);
}

@media (max-width: 768px) {
  .points-overview {
    grid-template-columns: 1fr;
  }
}
</style>
