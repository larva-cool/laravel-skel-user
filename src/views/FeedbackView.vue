<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  category: '功能建议',
  content: '',
  contact: '',
})

const rows = [
  { category: '功能建议', content: '希望增加积分兑换记录筛选', status: '处理中', createdAt: '2026-06-12' },
  { category: '问题反馈', content: '通知列表加载较慢', status: '已提交', createdAt: '2026-06-10' },
]

function submit() {
  ElMessage.success('反馈已提交，接口接入后将同步到服务端')
  form.content = ''
}
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">反馈中心</h1>
      <p class="page-description">提交问题、建议或账户相关咨询，并跟踪处理状态。</p>
    </div>

    <el-card class="content-card">
      <template #header>提交反馈</template>
      <el-form :model="form" label-width="96px">
        <el-form-item label="反馈类型">
          <el-select v-model="form.category">
            <el-option label="功能建议" value="功能建议" />
            <el-option label="问题反馈" value="问题反馈" />
            <el-option label="账户咨询" value="账户咨询" />
          </el-select>
        </el-form-item>
        <el-form-item label="反馈内容">
          <el-input v-model="form.content" type="textarea" :rows="5" placeholder="请描述你的问题或建议" />
        </el-form-item>
        <el-form-item label="联系方式">
          <el-input v-model="form.contact" placeholder="手机号或邮箱，可选" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submit">提交反馈</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="content-card">
      <template #header>历史反馈</template>
      <el-table :data="rows">
        <el-table-column prop="category" label="类型" width="120" />
        <el-table-column prop="content" label="内容" />
        <el-table-column prop="status" label="状态" width="120" />
        <el-table-column prop="createdAt" label="提交时间" width="140" />
      </el-table>
    </el-card>
  </div>
</template>
