<script setup lang="ts">
import { createAddress, deleteAddress, getAddresses, updateAddress, type AddressItem, type AddressPayload } from '@/api/address'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { onMounted, reactive, ref } from 'vue'

const addresses = ref<AddressItem[]>([])
const loading = ref(false)
const dialogVisible = ref(false)
const submitting = ref(false)
const editingId = ref<number | null>(null)
const formRef = ref<FormInstance>()

const pagination = reactive({
  currentPage: 1,
  pageSize: 15,
  total: 0,
})

const form = reactive<AddressPayload>({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  address: '',
  is_default: false,
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入收货人', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  province: [{ required: true, message: '请输入省份', trigger: 'blur' }],
  city: [{ required: true, message: '请输入城市', trigger: 'blur' }],
  district: [{ required: true, message: '请输入区县', trigger: 'blur' }],
  address: [{ required: true, message: '请输入详细地址', trigger: 'blur' }],
}

function resetForm() {
  editingId.value = null
  form.name = ''
  form.phone = ''
  form.province = ''
  form.city = ''
  form.district = ''
  form.address = ''
  form.is_default = false
  formRef.value?.clearValidate()
}

async function fetchAddresses() {
  loading.value = true
  try {
    const response = await getAddresses({
      page: pagination.currentPage,
      per_page: pagination.pageSize,
    })
    addresses.value = response.data
    pagination.currentPage = response.meta.current_page
    pagination.pageSize = response.meta.per_page
    pagination.total = response.meta.total
  } finally {
    loading.value = false
  }
}

function handleAdd() {
  resetForm()
  dialogVisible.value = true
}

function handleEdit(row: AddressItem) {
  editingId.value = row.id
  form.name = row.name
  form.phone = String(row.phone)
  form.province = row.province
  form.city = row.city
  form.district = row.district
  form.address = row.address
  form.is_default = row.is_default
  dialogVisible.value = true
}

async function submitAddress() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }

  submitting.value = true
  try {
    if (editingId.value) {
      await updateAddress(editingId.value, form)
      ElMessage.success('地址更新成功')
    } else {
      await createAddress(form)
      ElMessage.success('地址新增成功')
    }
    dialogVisible.value = false
    resetForm()
    fetchAddresses()
  } finally {
    submitting.value = false
  }
}

async function handleSetDefault(row: AddressItem) {
  await updateAddress(row.id, {
    name: row.name,
    phone: String(row.phone),
    province: row.province,
    city: row.city,
    district: row.district,
    address: row.address,
    is_default: true,
  })
  ElMessage.success('默认地址设置成功')
  fetchAddresses()
}

async function handleDelete(row: AddressItem) {
  await ElMessageBox.confirm(`确定删除 ${row.name} 的收货地址吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
  await deleteAddress(row.id)
  ElMessage.success('地址已删除')
  fetchAddresses()
}

function handleCurrentChange(page: number) {
  pagination.currentPage = page
  fetchAddresses()
}

function handleSizeChange(pageSize: number) {
  pagination.pageSize = pageSize
  pagination.currentPage = 1
  fetchAddresses()
}

onMounted(() => {
  fetchAddresses()
})
</script>

<template>
  <div class="page-shell">
    <div class="page-heading">
      <div>
        <h1 class="page-title">收货地址</h1>
        <p class="page-description">管理常用收货地址。</p>
      </div>
      <el-button type="primary" @click="handleAdd">新增地址</el-button>
    </div>

    <el-card class="content-card">
      <el-table v-loading="loading" :data="addresses" empty-text="暂无收货地址">
        <el-table-column prop="name" label="收货人" width="120" />
        <el-table-column prop="phone_display" label="手机号" width="150" />
        <el-table-column label="地区" min-width="220">
          <template #default="{ row }">{{ row.province }} {{ row.city }} {{ row.district }}</template>
        </el-table-column>
        <el-table-column prop="address" label="详细地址" min-width="240" show-overflow-tooltip />
        <el-table-column label="默认" width="100">
          <template #default="{ row }">
            <el-tag v-if="row.is_default" type="success">默认</el-tag>
            <el-button v-else link type="primary" @click="handleSetDefault(row)">设为默认</el-button>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-bar">
        <el-pagination
          :current-page="pagination.currentPage"
          :page-size="pagination.pageSize"
          layout="total, prev, pager, next, sizes"
          :total="pagination.total"
          :page-sizes="[15, 30, 50, 100]"
          @current-change="handleCurrentChange"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="editingId ? '编辑收货地址' : '新增收货地址'" width="560px" @closed="resetForm">
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="收货人" prop="name">
          <el-input v-model="form.name" placeholder="请输入收货人姓名" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入手机号" />
        </el-form-item>
        <div class="form-grid">
          <el-form-item label="省份" prop="province">
            <el-input v-model="form.province" placeholder="请输入省份" />
          </el-form-item>
          <el-form-item label="城市" prop="city">
            <el-input v-model="form.city" placeholder="请输入城市" />
          </el-form-item>
          <el-form-item label="区县" prop="district">
            <el-input v-model="form.district" placeholder="请输入区县" />
          </el-form-item>
        </div>
        <el-form-item label="详细地址" prop="address">
          <el-input v-model="form.address" type="textarea" :rows="3" placeholder="请输入街道、门牌号等详细地址" />
        </el-form-item>
        <el-form-item label="默认地址">
          <el-switch v-model="form.is_default" active-text="设为默认" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitAddress">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.page-heading {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 768px) {
  .page-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
