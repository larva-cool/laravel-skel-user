<script setup lang="ts">
import { checkAccountExists, emailRegister } from '@/api/auth'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { UserPlus } from 'lucide-vue-next'
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const authStore = useAuthStore()

const router = useRouter()
const route = useRoute()
const formRef = ref<FormInstance>()
const loading = ref(false)
const checkingEmail = ref(false)

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  device: 'PC',
  invite_code: '',
})

const rules: FormRules = {
  name: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度在 2 到 20 个字符', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' },
    {
      validator: async (rule, value, callback) => {
        if (!value) return callback()
        checkingEmail.value = true
        try {
          const { exists } = await checkAccountExists({ account: value })
          if (exists) {
            callback(new Error('该邮箱已被注册，请直接登录'))
          } else {
            callback()
          }
        } catch (error) {
          callback()
        } finally {
          checkingEmail.value = false
        }
      },
      trigger: 'blur',
    },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' },
  ],
  password_confirmation: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur',
    },
  ],
}

onMounted(() => {
  // 读取URL中的邀请码
  const inviteCode = route.query.invite_code as string
  if (inviteCode) {
    form.invite_code = inviteCode
  }
})

async function handleRegister() {
  loading.value = true
  try {
    await formRef.value?.validate()
    const response = await emailRegister(form)
    authStore.setToken(response.access_token, response.token_type)
    authStore.setUser(response.user)
    ElMessage.success('注册成功')
    router.replace('/')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-card">
      <div class="brand-mark">
        <UserPlus :size="30" />
      </div>
      <h1>邮箱账号注册</h1>
      <p>使用邮箱创建新账号，注册成功后可登录会员中心。</p>

      <el-form ref="formRef" :model="form" :rules="rules" size="large" label-position="top">
        <el-form-item label="昵称" prop="name">
          <el-input v-model="form.name" placeholder="请输入您的昵称" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入您的邮箱地址" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" show-password placeholder="请设置登录密码" />
        </el-form-item>
        <el-form-item label="确认密码" prop="password_confirmation">
          <el-input v-model="form.password_confirmation" type="password" show-password placeholder="请再次输入密码" />
        </el-form-item>
        <el-button type="primary" size="large" class="login-button" :loading="loading" @click="handleRegister">
          注册新账号
        </el-button>
      </el-form>

      <div class="login-switch">
        <span>已有账号？</span>
        <RouterLink to="/login">立即登录</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/register/sms">手机验证码注册</RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.login-page {
  display: grid;
  place-items: center;
  min-height: 100vh;
  padding: 24px;
  background:
    radial-gradient(circle at 15% 18%, rgb(16 185 129 / 18%), transparent 32%),
    radial-gradient(circle at 80% 10%, rgb(29 78 216 / 18%), transparent 30%),
    linear-gradient(135deg, #eef5ff 0%, #f8fafc 100%);
}

.login-card {
  width: min(420px, 100%);
  padding: 36px;
  border-radius: 24px;
  background: rgb(255 255 255 / 86%);
  box-shadow: var(--app-shadow);
  backdrop-filter: blur(18px);

  h1 {
    margin: 18px 0 8px;
    font-size: 28px;
  }

  p {
    margin: 0 0 28px;
    color: var(--app-muted);
    line-height: 1.7;
  }
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 18px;
  color: #fff;
  background: linear-gradient(135deg, var(--app-primary), var(--app-accent));
}

.login-button {
  width: 100%;
}

.login-switch {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  color: var(--app-muted);
  font-size: 14px;

  .divider {
    color: #e5e7eb;
  }

  a {
    color: var(--app-primary);
    font-weight: 600;
  }
}
</style>
