<template>
  <div class="register-page">
    <div class="register-card">
      <div class="register-header">
        <h1>创建账号</h1>
        <p>注册后即可使用云图库</p>
      </div>

      <a-form
        ref="formRef"
        :model="formState"
        :rules="rules"
        name="register"
        layout="vertical"
        autocomplete="off"
        @finish="handleRegister"
        @finish-failed="handleFinishFailed"
      >
        <a-form-item label="账号" name="userAccount">
          <a-input
            v-model:value="formState.userAccount"
            size="large"
            placeholder="请输入账号"
            allow-clear
          />
        </a-form-item>

        <a-form-item label="密码" name="userPassword">
          <a-input-password
            v-model:value="formState.userPassword"
            size="large"
            placeholder="请输入密码"
          />
        </a-form-item>

        <a-form-item label="确认密码" name="checkPassword">
          <a-input-password
            v-model:value="formState.checkPassword"
            size="large"
            placeholder="请再次输入密码"
          />
        </a-form-item>

        <a-form-item class="submit-item">
          <a-button
            type="primary"
            html-type="submit"
            size="large"
            block
            :loading="submitting"
          >
            注册
          </a-button>
        </a-form-item>
      </a-form>

      <div class="login-link">
        已有账号？
        <a @click="goToLogin">立即登录</a>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { message, type FormInstance } from 'ant-design-vue'
import type { Rule } from 'ant-design-vue/es/form'
import { useRouter } from 'vue-router'
import { userRegister } from '@/api/userController'

const router = useRouter()
const formRef = ref<FormInstance>()
const submitting = ref(false)

const formState = reactive<API.UserRegisterRequest>({
  userAccount: '',
  userPassword: '',
  checkPassword: '',
})

const validateCheckPassword = async (_rule: Rule, value: string) => {
  if (!value) {
    return Promise.reject('请再次输入密码')
  }

  if (value !== formState.userPassword) {
    return Promise.reject('两次输入的密码不一致')
  }

  return Promise.resolve()
}

const rules: Record<string, Rule[]> = {
  userAccount: [
    {
      required: true,
      message: '请输入账号',
      trigger: 'blur',
    },
    {
      min: 4,
      max: 20,
      message: '账号长度应为 4～20 个字符',
      trigger: 'blur',
    },
  ],
  userPassword: [
    {
      required: true,
      message: '请输入密码',
      trigger: 'blur',
    },
    {
      min: 8,
      max: 20,
      message: '密码长度应为 8～20 个字符',
      trigger: 'blur',
    },
  ],
  checkPassword: [
    {
      required: true,
      validator: validateCheckPassword,
      trigger: ['blur', 'change'],
    },
  ],
}

const handleRegister = async () => {
  if (submitting.value) {
    return
  }

  submitting.value = true

  try {
    const res = await userRegister({
      userAccount: formState.userAccount,
      userPassword: formState.userPassword,
      checkPassword: formState.checkPassword,
    })

    if (res.data.code === 0) {
      message.success('注册成功，请登录')
      await router.push('/user/login')
      return
    }

    message.error(res.data.message || '注册失败')
  } catch (error) {
    console.error('注册请求失败：', error)
    message.error('注册请求失败，请检查后端服务')
  } finally {
    submitting.value = false
  }
}

const handleFinishFailed = () => {
  message.warning('请先正确填写注册信息')
}

const goToLogin = () => {
  router.push('/user/login')
}
</script>

<style scoped>
.register-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: calc(100vh - 180px);
  padding: 48px 16px;
  box-sizing: border-box;
  background:
    radial-gradient(circle at top left, rgba(22, 119, 255, 0.12), transparent 32%),
    linear-gradient(135deg, #f7faff 0%, #f5f5f5 100%);
}

.register-card {
  width: 100%;
  max-width: 440px;
  padding: 36px 40px;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
}

.register-header {
  margin-bottom: 28px;
  text-align: center;
}

.register-header h1 {
  margin: 0 0 8px;
  color: #1f1f1f;
  font-size: 28px;
  font-weight: 600;
}

.register-header p {
  margin: 0;
  color: #8c8c8c;
  font-size: 14px;
}

.submit-item {
  margin-top: 8px;
  margin-bottom: 18px;
}

.login-link {
  color: #8c8c8c;
  font-size: 14px;
  text-align: center;
}

.login-link a {
  color: #1677ff;
  cursor: pointer;
}

.login-link a:hover {
  color: #4096ff;
}

:deep(.ant-input),
:deep(.ant-input-affix-wrapper) {
  border-radius: 8px;
}

:deep(.ant-btn) {
  height: 42px;
  border-radius: 8px;
}

@media screen and (max-width: 576px) {
  .register-page {
    padding: 24px 12px;
  }

  .register-card {
    padding: 28px 20px;
    border-radius: 12px;
  }

  .register-header h1 {
    font-size: 24px;
  }
}
</style>