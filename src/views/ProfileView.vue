<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  nickname: '会员用户',
  mobile: '138****8888',
  email: 'user@example.com',
  gender: '保密',
  birthday: '',
})

function saveProfile() {
  ElMessage.success('资料保存成功，接口接入后将同步到服务端')
}
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">个人资料</h1>
      <p class="page-description">维护头像、昵称、手机号、邮箱等基础资料。</p>
    </div>

    <el-card class="content-card">
      <el-form :model="form" label-width="96px" class="profile-form">
        <el-form-item label="头像">
          <el-avatar :size="72">会员</el-avatar>
          <el-button class="upload-button">更换头像</el-button>
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="form.nickname" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="form.mobile" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="form.gender">
            <el-option label="保密" value="保密" />
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
          </el-select>
        </el-form-item>
        <el-form-item label="生日">
          <el-date-picker v-model="form.birthday" type="date" placeholder="选择日期" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveProfile">保存资料</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.profile-form {
  max-width: 640px;
}

.upload-button {
  margin-left: 16px;
}
</style>
