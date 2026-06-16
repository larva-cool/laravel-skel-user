<script setup lang="ts">
const notices = [
  { title: '会员等级权益将于本周更新', type: '公告', isRead: false, createdAt: '2026-06-16 09:00' },
  { title: '您的积分即将到期，请及时使用', type: '通知', isRead: false, createdAt: '2026-06-15 18:20' },
  { title: '系统维护通知', type: '公告', isRead: true, createdAt: '2026-06-12 21:00' },
]
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">通知公告</h1>
      <p class="page-description">查看系统公告、账户通知和业务提醒。</p>
    </div>

    <el-card class="content-card">
      <el-tabs model-value="all">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="通知" name="notice" />
        <el-tab-pane label="公告" name="announcement" />
      </el-tabs>
      <el-table :data="notices">
        <el-table-column prop="title" label="标题" />
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column prop="createdAt" label="时间" width="180" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.isRead ? 'info' : 'primary'">{{ row.isRead ? '已读' : '未读' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template #default>
            <el-button link type="primary">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>
