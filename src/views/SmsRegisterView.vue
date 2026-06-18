<script setup lang="ts">
import { checkAccountExists, phoneRegister, sendSmsCaptcha } from '@/api/auth'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { Smartphone } from 'lucide-vue-next'
import { onMounted, onUnmounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const authStore = useAuthStore()

const router = useRouter()
const route = useRoute()
const formRef = ref<FormInstance>()
const loading = ref(false)
const checkingPhone = ref(false)
const countdown = ref(0)
let countdownTimer: number | undefined

const form = reactive({
  name: '',
  phone: '',
  verify_code: '',
  device: 'PC',
  invite_code: '',
})

const rules: FormRules = {
  name: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度在 2 到 20 个字符', trigger: 'blur' },
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' },
    {
      validator: async (rule, value, callback) => {
        if (!value) return callback()
        checkingPhone.value = true
        try {
          const { exists } = await checkAccountExists({ account: value })
          if (exists) {
            callback(new Error('该手机号已被注册，请直接登录'))
          } else {
            callback()
          }
        } catch (error) {
          callback()
        } finally {
          checkingPhone.value = false
        }
      },
      trigger: 'blur',
    },
  ],
  verify_code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { len: 6, message: '验证码长度为6位', trigger: 'blur' },
  ],
}

async function sendCode() {
  if (!form.phone) {
    ElMessage.warning('请先输入手机号')
    return
  }
  if (!/^1[3-9]\d{9}$/.test(form.phone)) {
    ElMessage.warning('请输入正确的手机号')
    return
  }
  if (countdown.value > 0) return

  try {
    await sendSmsCaptcha({ phone: form.phone, scene: 'register' })
    ElMessage.success('验证码发送成功')
    countdown.value = 60
    countdownTimer = window.setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        window.clearInterval(countdownTimer)
        countdownTimer = undefined
      }
    }, 1000)
  } catch (error) {
    console.error('发送验证码失败:', error)
  }
}

onMounted(() => {
  // 读取URL中的邀请码
  const inviteCode = route.query.invite_code as string
  if (inviteCode) {
    form.invite_code = inviteCode
  }
})

onUnmounted(() => {
  // 清理倒计时定时器，防止内存泄漏
  if (countdownTimer) {
    window.clearInterval(countdownTimer)
    countdownTimer = undefined
  }
})

async function handleRegister() {
  loading.value = true
  try {
    await formRef.value?.validate()
    const response = await phoneRegister(form)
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
        <Smartphone :size="30" />
      </div>
      <h1>手机验证码注册</h1>
      <p>使用手机号快速注册，无需设置密码，验证码登录更安全。</p>

      <el-form ref="formRef" :model="form" :rules="rules" size="large" label-position="top">
        <el-form-item label="昵称" prop="name">
          <el-input v-model="form.name" placeholder="请输入您的昵称" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入您的手机号" />
        </el-form-item>
        <el-form-item label="验证码" prop="verify_code">
          <div class="flex gap-2">
            <el-input v-model="form.verify_code" placeholder="请输入6位验证码" class="flex-1" />
            <el-button :disabled="countdown > 0" @click="sendCode">
              {{ countdown > 0 ? `${countdown}秒后重发` : '获取验证码' }}
            </el-button>
          </div>
        </el-form-item>
        <el-button type="primary" size="large" class="login-button" :loading="loading" @click="handleRegister">
          注册新账号
        </el-button>
      </el-form>

      <div class="login-switch">
        <span>已有账号？</span>
        <RouterLink to="/login">立即登录</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/register">邮箱密码注册</RouterLink>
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

.flex {
  display: flex;
}

.gap-2 {
  gap: 8px;
}

.flex-1 {
  flex: 1;
}
</style>
