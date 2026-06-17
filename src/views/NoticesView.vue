<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import { clearReadNotices, getNotices, getUnreadNotices, markAllNoticesRead, markNoticeRead, type NoticeItem } from '@/api/notice'

const loading = ref(false)
const notices = ref<NoticeItem[]>([])
const activeTab = ref('all')

const pagination = reactive({
  currentPage: 1,
  pageSize: 15,
  total: 0,
})

async function fetchNotices() {
  loading.value = true
  try {
    let response
    if (activeTab.value === 'unread') {
      response = await getUnreadNotices({
        page: pagination.currentPage,
        per_page: pagination.pageSize,
      })
    } else {
      response = await getNotices({
        page: pagination.currentPage,
        per_page: pagination.pageSize,
        read: activeTab.value === 'all' ? undefined : activeTab.value,
      })
    }
    notices.value = response.data
    pagination.currentPage = response.meta.current_page
    pagination.pageSize = response.meta.per_page
    pagination.total = response.meta.total
  } catch (error) {
    console.error('获取通知失败:', error)
  } finally {
    loading.value = false
  }
}

function handleTabChange(tabName: string) {
  activeTab.value = tabName
  pagination.currentPage = 1
  fetchNotices()
}

function handleCurrentChange(page: number) {
  pagination.currentPage = page
  fetchNotices()
}

function handleSizeChange(pageSize: number) {
  pagination.pageSize = pageSize
  pagination.currentPage = 1
  fetchNotices()
}

async function handleMarkRead(row: NoticeItem) {
  try {
    await markNoticeRead(row.id)
    ElMessage.success('标记已读成功')
    fetchNotices()
  } catch (error) {
    console.error('标记已读失败:', error)
  }
}

async function handleMarkAllRead() {
  try {
    await markAllNoticesRead()
    ElMessage.success('全部标记已读成功')
    fetchNotices()
  } catch (error) {
    console.error('全部标记已读失败:', error)
  }
}

async function handleClearRead() {
  try {
    await clearReadNotices()
    ElMessage.success('清空已读通知成功')
    fetchNotices()
  } catch (error) {
    console.error('清空已读通知失败:', error)
  }
}

onMounted(() => {
  fetchNotices()
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">通知公告</h1>
      <p class="page-description">查看系统公告、账户通知和业务提醒。</p>
    </div>

    <el-card class="content-card">
      <div class="tab-header">
        <el-tabs v-model="activeTab" @tab-change="handleTabChange">
          <el-tab-pane label="全部" name="all" />
          <el-tab-pane label="未读" name="unread" />
          <el-tab-pane label="通知" name="notice" />
          <el-tab-pane label="公告" name="announcement" />
        </el-tabs>
        <div class="tab-actions">
          <el-button v-if="activeTab === 'all'" type="primary" link @click="handleMarkAllRead">
            全部标记已读
          </el-button>
          <el-button v-if="activeTab === 'all'" type="danger" link @click="handleClearRead">
            清空已读
          </el-button>
        </div>
      </div>

      <el-table v-loading="loading" :data="notices" empty-text="暂无通知">
        <el-table-column prop="title" label="标题" min-width="200" />
        <el-table-column label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.type === 'announcement' ? 'warning' : 'info'">
              {{ row.type === 'announcement' ? '公告' : '通知' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="时间" width="180" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.is_read ? 'info' : 'primary'">
              {{ row.is_read ? '已读' : '未读' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button v-if="!row.is_read" link type="primary" @click="handleMarkRead(row)">
              标记已读
            </el-button>
            <span v-else class="text-muted">已读</span>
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
.tab-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.tab-actions {
  display: flex;
  gap: 12px;
}

.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
}

.text-muted {
  color: var(--app-muted);
  font-size: 13px;
}

@media (max-width: 768px) {
  .tab-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
