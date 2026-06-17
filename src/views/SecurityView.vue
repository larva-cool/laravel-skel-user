<script setup lang="ts">
import { changePassword, changePhone, sendSecuritySmsCaptcha } from '@/api/security'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { computed, onBeforeUnmount, reactive, ref } from 'vue'

const passwordDialogVisible = ref(false)
const passwordLoading = ref(false)
const passwordFormRef = ref<FormInstance>()

const phoneDialogVisible = ref(false)
const phoneLoading = ref(false)
const phoneCaptchaLoading = ref(false)
const phoneCountdown = ref(0)
const phoneFormRef = ref<FormInstance>()
let phoneCountdownTimer: number | undefined

const passwordForm = reactive({
  old_password: '',
  password: '',
})

const phoneForm = reactive({
  phone: '',
  verify_code: '',
})

const passwordRules: FormRules = {
  old_password: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  password: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
}

const phoneRules: FormRules = {
  phone: [{ required: true, message: '请输入新手机号', trigger: 'blur' }],
  verify_code: [{ required: true, message: '请输入短信验证码', trigger: 'blur' }],
}

const items = [
  { title: '登录密码', desc: '建议定期修改密码，提高账户安全性', status: '已设置', type: 'success' },
  { title: '绑定手机号', desc: '用于登录验证和安全通知', status: '已绑定', type: 'success' },
  { title: '绑定邮箱', desc: '用于找回密码和接收重要通知', status: '待完善', type: 'warning' },
]

const phoneCaptchaButtonText = computed(() => (phoneCountdown.value > 0 ? `${phoneCountdown.value}s 后重试` : '获取验证码'))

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

function handleAction(title: string) {
  if (title === '登录密码') {
    passwordDialogVisible.value = true
    return
  }

  if (title === '绑定手机号') {
    phoneDialogVisible.value = true
    return
  }

  ElMessage.info(`${title} 功能已预留，待接口接入`)
}

async function submitPassword() {
  await passwordFormRef.value?.validate()
  passwordLoading.value = true
  try {
    const response = await changePassword({
      old_password: passwordForm.old_password,
      password: passwordForm.password,
    })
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
    if (response.verify_code) {
      phoneForm.verify_code = response.verify_code
    }
    ElMessage.success('验证码已发送')
  } finally {
    phoneCaptchaLoading.value = false
  }
}

async function submitPhone() {
  await phoneFormRef.value?.validate()
  phoneLoading.value = true
  try {
    const response = await changePhone({
      phone: phoneForm.phone,
      verify_code: phoneForm.verify_code,
    })
    ElMessage.success(response.message || '手机修改完成')
    phoneDialogVisible.value = false
    resetPhoneForm()
  } finally {
    phoneLoading.value = false
  }
}

onBeforeUnmount(() => {
  window.clearInterval(phoneCountdownTimer)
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
