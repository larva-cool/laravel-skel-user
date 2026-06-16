<script setup lang="ts">
import { sendSmsCaptcha } from '@/api/auth'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { LockKeyhole } from 'lucide-vue-next'
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const authStore = useAuthStore()
const formRef = ref<FormInstance>()
const loading = ref(false)
const captchaLoading = ref(false)
const countdown = ref(0)
const loginType = ref<'password' | 'sms'>('password')
let countdownTimer: number | undefined

const form = reactive({
  account: '',
  password: '',
  phone: '',
  verify_code: '',
  device: 'PC',
})

const rules = computed<FormRules>(() => {
  if (loginType.value === 'sms') {
    return {
      phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
      verify_code: [{ required: true, message: '请输入短信验证码', trigger: 'blur' }],
    }
  }

  return {
    account: [{ required: true, message: '请输入手机号、邮箱或用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  }
})

const captchaButtonText = computed(() => (countdown.value > 0 ? `${countdown.value}s 后重试` : '获取验证码'))

function startCountdown(seconds: number) {
  countdown.value = seconds
  window.clearInterval(countdownTimer)
  countdownTimer = window.setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) {
      window.clearInterval(countdownTimer)
    }
  }, 1000)
}

async function sendCaptcha() {
  if (!form.phone) {
    ElMessage.warning('请先输入手机号')
    return
  }

  captchaLoading.value = true
  try {
    const response = await sendSmsCaptcha({ phone: form.phone, scene: 'login' })
    startCountdown(response.wait_time)
    if (response.verify_code) {
      form.verify_code = response.verify_code
    }
    ElMessage.success('验证码已发送')
  } finally {
    captchaLoading.value = false
  }
}

async function handleLogin() {
  await formRef.value?.validate()
  loading.value = true
  try {
    if (loginType.value === 'sms') {
      await authStore.phoneLogin({
        phone: form.phone,
        verify_code: Number(form.verify_code),
        device: form.device,
      })
    } else {
      await authStore.login({
        account: form.account,
        password: form.password,
        device: form.device,
      })
    }

    ElMessage.success('登录成功')
    router.replace('/')
  } finally {
    loading.value = false
  }
}

function switchLoginType(type: 'password' | 'sms') {
  loginType.value = type
  formRef.value?.clearValidate()
}

onBeforeUnmount(() => {
  window.clearInterval(countdownTimer)
})
</script>

<template>
  <main class="login-page">
    <section class="login-card">
      <div class="brand-mark">
        <LockKeyhole :size="30" />
      </div>
      <h1>会员中心登录</h1>
      <p>登录后管理个人资料、账户安全、积分与消息通知。</p>

      <el-tabs :model-value="loginType" stretch @tab-change="(name) => switchLoginType(name as 'password' | 'sms')">
        <el-tab-pane label="密码登录" name="password" />
        <el-tab-pane label="短信登录" name="sms" />
      </el-tabs>

      <el-form ref="formRef" :model="form" :rules="rules" size="large" label-position="top">
        <template v-if="loginType === 'password'">
          <el-form-item label="账号" prop="account">
            <el-input v-model="form.account" placeholder="请输入手机号、邮箱或用户名" />
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="form.password" type="password" show-password placeholder="请输入登录密码" />
          </el-form-item>
        </template>

        <template v-else>
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="form.phone" placeholder="请输入手机号" />
          </el-form-item>
          <el-form-item label="短信验证码" prop="verify_code">
            <el-input v-model="form.verify_code" placeholder="请输入 6 位验证码">
              <template #append>
                <el-button :loading="captchaLoading" :disabled="countdown > 0" @click="sendCaptcha">
                  {{ captchaButtonText }}
                </el-button>
              </template>
            </el-input>
          </el-form-item>
        </template>

        <el-button type="primary" size="large" class="login-button" :loading="loading" @click="handleLogin">
          登录会员中心
        </el-button>
      </el-form>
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
    margin: 0 0 20px;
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
</style>
