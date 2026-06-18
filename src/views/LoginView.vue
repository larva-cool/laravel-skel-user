<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { LockKeyhole } from 'lucide-vue-next'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const authStore = useAuthStore()
const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({
  account: '',
  password: '',
  device: 'PC',
})

const rules: FormRules = {
  account: [{ required: true, message: '请输入手机号、邮箱或用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

async function handleLogin() {
  loading.value = true
  try {
    await formRef.value?.validate()
    await authStore.login({
      account: form.account,
      password: form.password,
      device: form.device,
    })
    ElMessage.success('登录成功')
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
        <LockKeyhole :size="30" />
      </div>
      <h1>账号密码登录</h1>
      <p>使用手机号、邮箱或用户名登录会员中心。</p>

      <el-form ref="formRef" :model="form" :rules="rules" size="large" label-position="top">
        <el-form-item label="账号" prop="account">
          <el-input v-model="form.account" placeholder="请输入手机号、邮箱或用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" show-password placeholder="请输入登录密码" />
        </el-form-item>
        <el-button type="primary" size="large" class="login-button" :loading="loading" @click="handleLogin">
          登录会员中心
        </el-button>
      </el-form>

      <div class="login-switch">
        <span>想用验证码登录？</span>
        <RouterLink to="/login/sms">手机短信登录</RouterLink>
        <span class="divider">|</span>
        <span>还没有账号？</span>
        <RouterLink to="/register">立即注册</RouterLink>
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
