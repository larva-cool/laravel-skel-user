<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const checked = ref(false)
const records = [
  { date: '2026-06-16', points: '+10', remark: '每日签到' },
  { date: '2026-06-15', points: '+10', remark: '连续签到奖励' },
  { date: '2026-06-14', points: '+10', remark: '每日签到' },
]

function handleCheckin() {
  checked.value = true
  ElMessage.success('签到成功，接口接入后将同步奖励')
}
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">签到中心</h1>
      <p class="page-description">完成每日签到，累积连续天数并获得积分奖励。</p>
    </div>

    <section class="checkin-panel">
      <div>
        <span>连续签到</span>
        <strong>7 天</strong>
        <p>再坚持 3 天可获得额外奖励</p>
      </div>
      <el-button type="primary" size="large" :disabled="checked" @click="handleCheckin">
        {{ checked ? '今日已签到' : '立即签到' }}
      </el-button>
    </section>

    <el-card class="content-card">
      <template #header>签到记录</template>
      <el-table :data="records">
        <el-table-column prop="date" label="日期" />
        <el-table-column prop="points" label="积分" />
        <el-table-column prop="remark" label="说明" />
      </el-table>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.checkin-panel {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: center;
  padding: 30px;
  border-radius: 22px;
  color: #fff;
  background: linear-gradient(135deg, #10b981, #1d4ed8);
  box-shadow: var(--app-shadow);

  span,
  p {
    color: rgb(255 255 255 / 78%);
  }

  strong {
    display: block;
    margin: 8px 0;
    font-size: 42px;
  }

  p {
    margin: 0;
  }
}
</style>
