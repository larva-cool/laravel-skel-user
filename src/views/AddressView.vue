<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const addresses = ref([
  { id: 1, receiver: '张三', mobile: '138****8888', region: '广东省 深圳市 南山区', detail: '科技园 1 号楼', isDefault: true },
  { id: 2, receiver: '李四', mobile: '139****6666', region: '浙江省 杭州市 西湖区', detail: '文三路 88 号', isDefault: false },
])

function handleAdd() {
  ElMessage.info('新增地址弹窗已预留，待接口接入')
}
</script>

<template>
  <div class="page-shell">
    <div class="page-heading">
      <div>
        <h1 class="page-title">收货地址</h1>
        <p class="page-description">管理常用收货地址和默认地址。</p>
      </div>
      <el-button type="primary" @click="handleAdd">新增地址</el-button>
    </div>

    <el-card class="content-card">
      <el-table :data="addresses">
        <el-table-column prop="receiver" label="收货人" width="120" />
        <el-table-column prop="mobile" label="手机号" width="150" />
        <el-table-column prop="region" label="地区" />
        <el-table-column prop="detail" label="详细地址" />
        <el-table-column label="默认" width="100">
          <template #default="{ row }">
            <el-tag v-if="row.isDefault" type="success">默认</el-tag>
            <el-button v-else link type="primary">设为默认</el-button>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default>
            <el-button link type="primary">编辑</el-button>
            <el-button link type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.page-heading {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}
</style>
