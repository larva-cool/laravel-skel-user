<script setup lang="ts">
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'
import { getProfile, updateProfile } from '@/api/user'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const loading = ref(false)
const submitting = ref(false)
const formRef = ref<FormInstance>()

const form = reactive({
  nickname: '',
  mobile: '',
  email: '',
  gender: '保密',
  birthday: '',
})

const rules: FormRules = {
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  mobile: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' },
  ],
}

async function fetchProfile() {
  loading.value = true
  try {
    const response = await getProfile()
    if (response.data) {
      const user = response.data
      form.nickname = user.name || ''
      form.mobile = user.phone || ''
      form.email = user.email || ''
      form.gender = user.gender?.label || '保密'
      form.birthday = user.birthday || ''
      // 更新store中的用户信息
      authStore.setUser(user)
    }
  } catch (error) {
    console.error('获取用户资料失败:', error)
    ElMessage.error('获取用户资料失败')
  } finally {
    loading.value = false
  }
}

async function saveProfile() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }

  submitting.value = true
  try {
    const response = await updateProfile({
      name: form.nickname,
      gender: form.gender === '保密' ? undefined : form.gender,
      birthday: form.birthday,
    })
    ElMessage.success('资料保存成功')
    // 更新store中的用户信息
    if (response.data) {
      authStore.setUser(response.data)
    }
    // 重新获取用户资料以确保数据同步
    await fetchProfile()
  } catch (error) {
    console.error('保存资料失败:', error)
    ElMessage.error('保存资料失败')
  } finally {
    submitting.value = false
  }
}

function handleAvatarUpload() {
  // TODO: 实现头像上传功能
  ElMessage.info('头像上传功能开发中')
}

onMounted(() => {
  fetchProfile()
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">个人资料</h1>
      <p class="page-description">维护头像、昵称、手机号、邮箱等基础资料。</p>
    </div>

    <el-card class="content-card" v-loading="loading">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="96px" class="profile-form">
        <el-form-item label="头像">
          <el-avatar :size="72" :src="authStore.user?.avatar || ''">
            {{ authStore.user?.name?.charAt(0) || '会员' }}
          </el-avatar>
          <el-button class="upload-button" @click="handleAvatarUpload">更换头像</el-button>
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="手机号" prop="mobile">
          <el-input v-model="form.mobile" placeholder="请输入手机号" disabled />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" disabled />
        </el-form-item>
        <el-form-item label="性别">
          <el-select v-model="form.gender" placeholder="请选择性别">
            <el-option label="保密" value="保密" />
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
          </el-select>
        </el-form-item>
        <el-form-item label="生日">
          <el-date-picker v-model="form.birthday" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="submitting" @click="saveProfile">保存资料</el-button>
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
