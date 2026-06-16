<script setup lang="ts">
const rows = [
  { loginAt: '2026-06-16 10:22:10', ip: '127.0.0.1', device: 'Chrome / macOS', location: '广东 深圳', risk: '正常' },
  { loginAt: '2026-06-15 20:14:33', ip: '10.0.0.2', device: 'Safari / iPhone', location: '浙江 杭州', risk: '正常' },
  { loginAt: '2026-06-12 09:01:48', ip: '192.168.1.10', device: 'Edge / Windows', location: '未知', risk: '需关注' },
]
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">登录历史</h1>
      <p class="page-description">查看账号登录设备、IP、地点和风险提示。</p>
    </div>

    <el-card class="content-card">
      <el-table :data="rows">
        <el-table-column prop="loginAt" label="登录时间" width="180" />
        <el-table-column prop="ip" label="IP" width="140" />
        <el-table-column prop="device" label="设备" />
        <el-table-column prop="location" label="地点" />
        <el-table-column label="风险" width="100">
          <template #default="{ row }">
            <el-tag :type="row.risk === '正常' ? 'success' : 'warning'">{{ row.risk }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>
