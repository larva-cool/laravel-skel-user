<script setup lang="ts">
import { getProfile, updateAvatar, updateProfile, type UpdateAvatarResponse } from '@/api/user'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, type FormInstance, type FormRules, type UploadProps } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'

const authStore = useAuthStore()
const loading = ref(false)
const submitting = ref(false)
const avatarLoading = ref(false)
const formRef = ref<FormInstance>()
const avatarUrl = ref('')

const form = reactive({
  name: '',
  intro: '',
  bio: '',
  website: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
}

async function fetchProfile() {
  loading.value = true
  try {
    const user = await getProfile()
    if (user) {
      form.name = user.name || ''
      form.intro = user.intro || ''
      form.bio = user.bio || ''
      form.website = user.website || ''
      avatarUrl.value = user.avatar || ''
      authStore.setUser(user)
    }
  } catch (error) {
    console.error('获取用户资料失败:', error)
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
    const user = await updateProfile({
      name: form.name,
      intro: form.intro,
      bio: form.bio,
      website: form.website,
    })
    ElMessage.success('资料保存成功')
    if (user) {
      authStore.setUser(user)
    }
    await fetchProfile()
  } catch (error) {
    console.error('保存资料失败:', error)
  } finally {
    submitting.value = false
  }
}

const handleAvatarUpload: UploadProps['beforeUpload'] = async (rawFile: File) => {
  const isImage = rawFile.type.startsWith('image/')
  const isLt2M = rawFile.size / 1024 / 1024 < 2

  if (!isImage) {
    ElMessage.error('只能上传图片文件!')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!')
    return false
  }

  avatarLoading.value = true
  try {
    const response: UpdateAvatarResponse = await updateAvatar({ avatar: rawFile })
    ElMessage.success(response.message)
    avatarUrl.value = response.avatar
    await fetchProfile()
  } catch (error) {
    console.error('更新头像失败:', error)
    ElMessage.error('头像更新失败')
  } finally {
    avatarLoading.value = false
  }
  return false
}

onMounted(() => {
  fetchProfile()
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">个人资料</h1>
      <p class="page-description">维护头像、昵称、简介等基础资料。</p>
    </div>

    <el-card v-loading="loading" class="content-card">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="96px" class="profile-form">
        <el-form-item label="头像">
          <div class="avatar-wrapper">
            <el-avatar :size="80" :src="avatarUrl">
              {{ authStore.user?.name?.charAt(0) || '会' }}
            </el-avatar>
            <el-upload
              class="avatar-uploader" :show-file-list="false" :before-upload="handleAvatarUpload"
              accept="image/*">
              <el-button v-loading="avatarLoading" type="primary">
                更换头像
              </el-button>
            </el-upload>
          </div>
        </el-form-item>

        <el-form-item label="昵称" prop="name">
          <el-input v-model="form.name" placeholder="请输入昵称" maxlength="20" show-word-limit />
        </el-form-item>

        <el-form-item label="简介">
          <el-input
            v-model="form.intro" type="textarea" :rows="2" placeholder="简单介绍自己" maxlength="50"
            show-word-limit />
        </el-form-item>

        <el-form-item label="个人网站">
          <el-input v-model="form.website" type="url" placeholder="请输入个人网站地址" />
        </el-form-item>

        <el-form-item label="个人简介">
          <el-input v-model="form.bio" type="textarea" :rows="4" placeholder="详细介绍自己" maxlength="200" show-word-limit />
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

.avatar-wrapper {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar-uploader {
  display: inline-block;
}
</style>
