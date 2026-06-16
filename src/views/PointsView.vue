<script setup lang="ts">
const rows = [
  { type: '收入', points: '+100', source: '邀请奖励', createdAt: '2026-06-16 10:00', balance: 12860 },
  { type: '支出', points: '-200', source: '积分兑换', createdAt: '2026-06-14 15:22', balance: 12760 },
  { type: '收入', points: '+10', source: '每日签到', createdAt: '2026-06-13 09:10', balance: 12960 },
]
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">积分记录</h1>
      <p class="page-description">查看积分余额、收入支出流水和来源说明。</p>
    </div>

    <section class="points-overview">
      <el-card class="content-card"><span>当前余额</span><strong>12,860</strong></el-card>
      <el-card class="content-card"><span>累计收入</span><strong>18,420</strong></el-card>
      <el-card class="content-card"><span>累计支出</span><strong>5,560</strong></el-card>
    </section>

    <el-card class="content-card">
      <template #header>积分流水</template>
      <el-table :data="rows">
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column prop="points" label="变动" width="100" />
        <el-table-column prop="source" label="来源" />
        <el-table-column prop="createdAt" label="时间" width="180" />
        <el-table-column prop="balance" label="余额" width="120" />
      </el-table>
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

@media (max-width: 768px) {
  .points-overview {
    grid-template-columns: 1fr;
  }
}
</style>
