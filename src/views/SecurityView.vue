<script setup lang="ts">
import { changeEmail, changePassword, changePhone, sendSecurityMailCaptcha, sendSecuritySmsCaptcha } from '@/api/security'
import { updateUsername } from '@/api/user'
import { useAuthStore } from '@/stores/auth'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'

const authStore = useAuthStore()

const passwordDialogVisible = ref(false)
const passwordLoading = ref(false)
const passwordFormRef = ref<FormInstance>()

const phoneDialogVisible = ref(false)
const phoneLoading = ref(false)
const phoneCaptchaLoading = ref(false)
const phoneCountdown = ref(0)
const phoneFormRef = ref<FormInstance>()
let phoneCountdownTimer: number | undefined

const emailDialogVisible = ref(false)
const emailLoading = ref(false)
const emailCaptchaLoading = ref(false)
const emailCountdown = ref(0)
const emailFormRef = ref<FormInstance>()
let emailCountdownTimer: number | undefined

const usernameDialogVisible = ref(false)
const usernameLoading = ref(false)
const usernameFormRef = ref<FormInstance>()

const passwordForm = reactive({ old_password: '', password: '' })
const phoneForm = reactive({ phone: '', verify_code: '' })
const emailForm = reactive({ email: '', verify_code: '' })
const usernameForm = reactive({ username: '' })

const passwordRules: FormRules = {
  old_password: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  password: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
}

const phoneRules: FormRules = {
  phone: [{ required: true, message: '请输入新手机号', trigger: 'blur' }],
  verify_code: [{ required: true, message: '请输入短信验证码', trigger: 'blur' }],
}

const emailRules: FormRules = {
  email: [{ required: true, message: '请输入新邮箱', trigger: 'blur' }],
  verify_code: [{ required: true, message: '请输入邮箱验证码', trigger: 'blur' }],
}

const usernameRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名只能包含字母、数字和下划线', trigger: 'blur' },
  ],
}

const items = computed(() => {
  const user = authStore.user
  const hasPhone = Boolean(user?.phone)
  const hasEmail = Boolean(user?.email)
  const hasUsername = Boolean(user?.username)

  return [
    {
      title: '用户名',
      desc: '用于登录和展示个人标识',
      status: hasUsername ? user.username : '未设置',
      type: hasUsername ? 'success' : 'warning',
    },
    {
      title: '登录密码',
      desc: '建议定期修改密码，提高账户安全性',
      status: user?.is_password ? '已设置' : '未设置',
      type: user?.is_password ? 'success' : 'warning',
    },
    {
      title: '绑定手机号',
      desc: '用于登录验证和安全通知',
      status: hasPhone ? '已绑定' : '未绑定',
      type: hasPhone ? 'success' : 'warning',
    },
    {
      title: '绑定邮箱',
      desc: '用于找回密码和接收重要通知',
      status: hasEmail ? '已绑定' : '未绑定',
      type: hasEmail ? 'success' : 'warning',
    },
  ]
})

const phoneCaptchaButtonText = computed(() => (phoneCountdown.value > 0 ? `${phoneCountdown.value}s 后重试` : '获取验证码'))
const emailCaptchaButtonText = computed(() => (emailCountdown.value > 0 ? `${emailCountdown.value}s 后重试` : '获取验证码'))

function resetPasswordForm() {
  passwordForm.old_password = ''
  passwordForm.password = ''
  passwordFormRef.value?.clearValidate()
}

function resetPhoneForm() {
  phoneForm.phone = ''
  phoneForm.verify_code = ''
  phoneFormRef.value?.clearValidate()
}

function resetEmailForm() {
  emailForm.email = ''
  emailForm.verify_code = ''
  emailFormRef.value?.clearValidate()
}

function resetUsernameForm() {
  usernameForm.username = ''
  usernameFormRef.value?.clearValidate()
}

function startPhoneCountdown(seconds: number) {
  phoneCountdown.value = seconds
  window.clearInterval(phoneCountdownTimer)
  phoneCountdownTimer = window.setInterval(() => {
    phoneCountdown.value -= 1
    if (phoneCountdown.value <= 0) {
      window.clearInterval(phoneCountdownTimer)
    }
  }, 1000)
}

function startEmailCountdown(seconds: number) {
  emailCountdown.value = seconds
  window.clearInterval(emailCountdownTimer)
  emailCountdownTimer = window.setInterval(() => {
    emailCountdown.value -= 1
    if (emailCountdown.value <= 0) {
      window.clearInterval(emailCountdownTimer)
    }
  }, 1000)
}

function handleAction(title: string) {
  if (title === '用户名') {
    usernameForm.username = authStore.user?.username ?? ''
    usernameDialogVisible.value = true
    return
  }

  if (title === '登录密码') {
    passwordDialogVisible.value = true
    return
  }

  if (title === '绑定手机号') {
    phoneDialogVisible.value = true
    return
  }

  if (title === '绑定邮箱') {
    emailDialogVisible.value = true
  }
}

async function submitPassword() {
  await passwordFormRef.value?.validate()
  passwordLoading.value = true
  try {
    const response = await changePassword(passwordForm)
    ElMessage.success(response.message || '密码修改成功')
    passwordDialogVisible.value = false
    resetPasswordForm()
  } finally {
    passwordLoading.value = false
  }
}

async function sendPhoneCaptcha() {
  if (!phoneForm.phone) {
    ElMessage.warning('请先输入新手机号')
    return
  }
  phoneCaptchaLoading.value = true
  try {
    const response = await sendSecuritySmsCaptcha({ phone: phoneForm.phone, scene: 'login' })
    startPhoneCountdown(response.wait_time)
    if (response.verify_code) phoneForm.verify_code = response.verify_code
    ElMessage.success('验证码已发送')
  } finally {
    phoneCaptchaLoading.value = false
  }
}

async function submitPhone() {
  await phoneFormRef.value?.validate()
  phoneLoading.value = true
  try {
    const response = await changePhone(phoneForm)
    await authStore.fetchCurrentUser()
    ElMessage.success(response.message || '手机修改完成')
    phoneDialogVisible.value = false
    resetPhoneForm()
  } finally {
    phoneLoading.value = false
  }
}

async function sendEmailCaptcha() {
  if (!emailForm.email) {
    ElMessage.warning('请先输入新邮箱')
    return
  }
  emailCaptchaLoading.value = true
  try {
    const response = await sendSecurityMailCaptcha({ email: emailForm.email })
    startEmailCountdown(response.wait_time)
    if (response.verify_code) emailForm.verify_code = response.verify_code
    ElMessage.success('验证码已发送')
  } finally {
    emailCaptchaLoading.value = false
  }
}

async function submitEmail() {
  await emailFormRef.value?.validate()
  emailLoading.value = true
  try {
    const response = await changeEmail(emailForm)
    await authStore.fetchCurrentUser()
    ElMessage.success(response.message || '邮箱修改完成')
    emailDialogVisible.value = false
    resetEmailForm()
  } finally {
    emailLoading.value = false
  }
}

async function submitUsername() {
  await usernameFormRef.value?.validate()
  usernameLoading.value = true
  try {
    const response = await updateUsername(usernameForm)
    await authStore.fetchCurrentUser()
    ElMessage.success(response.message || '用户名修改成功')
    usernameDialogVisible.value = false
    resetUsernameForm()
  } finally {
    usernameLoading.value = false
  }
}

onMounted(() => {
  if (!authStore.user && authStore.token) {
    authStore.fetchCurrentUser()
  }
})

onBeforeUnmount(() => {
  window.clearInterval(phoneCountdownTimer)
  window.clearInterval(emailCountdownTimer)
})
</script>

<template>
  <div class="page-shell">
    <div>
      <h1 class="page-title">账户安全</h1>
      <p class="page-description">统一管理密码、手机号、邮箱等安全项。</p>
    </div>

    <el-card class="content-card">
      <div v-for="item in items" :key="item.title" class="security-item">
        <div>
          <strong>{{ item.title }}</strong>
          <p>{{ item.desc }}</p>
        </div>
        <div class="security-actions">
          <el-tag :type="item.type">{{ item.status }}</el-tag>
          <el-button @click="handleAction(item.title)">管理</el-button>
        </div>
      </div>
    </el-card>

    <el-dialog v-model="passwordDialogVisible" title="修改登录密码" width="420px" @closed="resetPasswordForm">
      <el-form ref="passwordFormRef" :model="passwordForm" :rules="passwordRules" label-position="top">
        <el-form-item label="旧密码" prop="old_password">
          <el-input v-model="passwordForm.old_password" type="password" show-password placeholder="请输入旧密码" />
        </el-form-item>
        <el-form-item label="新密码" prop="password">
          <el-input v-model="passwordForm.password" type="password" show-password placeholder="请输入新密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="passwordDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="passwordLoading" @click="submitPassword">确认修改</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="phoneDialogVisible" title="修改绑定手机号" width="420px" @closed="resetPhoneForm">
      <el-form ref="phoneFormRef" :model="phoneForm" :rules="phoneRules" label-position="top">
        <el-form-item label="新手机号" prop="phone">
          <el-input v-model="phoneForm.phone" placeholder="请输入新手机号" />
        </el-form-item>
        <el-form-item label="短信验证码" prop="verify_code">
          <el-input v-model="phoneForm.verify_code" placeholder="请输入短信验证码">
            <template #append>
              <el-button :loading="phoneCaptchaLoading" :disabled="phoneCountdown > 0" @click="sendPhoneCaptcha">
                {{ phoneCaptchaButtonText }}
              </el-button>
            </template>
          </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="phoneDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="phoneLoading" @click="submitPhone">确认修改</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="emailDialogVisible" title="修改绑定邮箱" width="420px" @closed="resetEmailForm">
      <el-form ref="emailFormRef" :model="emailForm" :rules="emailRules" label-position="top">
        <el-form-item label="新邮箱" prop="email">
          <el-input v-model="emailForm.email" placeholder="请输入新邮箱" />
        </el-form-item>
        <el-form-item label="邮箱验证码" prop="verify_code">
          <el-input v-model="emailForm.verify_code" placeholder="请输入邮箱验证码">
            <template #append>
              <el-button :loading="emailCaptchaLoading" :disabled="emailCountdown > 0" @click="sendEmailCaptcha">
                {{ emailCaptchaButtonText }}
              </el-button>
            </template>
          </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="emailDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="emailLoading" @click="submitEmail">确认修改</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="usernameDialogVisible" title="修改用户名" width="420px" @closed="resetUsernameForm">
      <el-form ref="usernameFormRef" :model="usernameForm" :rules="usernameRules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="usernameForm.username" placeholder="请输入新用户名" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="usernameDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="usernameLoading" @click="submitUsername">确认修改</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.security-item {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid var(--app-border);

  &:last-child {
    border-bottom: 0;
  }

  p {
    margin: 8px 0 0;
    color: var(--app-muted);
  }
}

.security-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}
</style>
