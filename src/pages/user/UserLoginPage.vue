<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <h1>欢迎登录</h1>
        <p>登录后即可进入云图库</p>
      </div>

      <a-form
        :model="formState"
        name="login"
        layout="vertical"
        autocomplete="off"
        @finish="onFinish"
        @finish-failed="onFinishFailed"
      >
        <a-form-item
          label="账号"
          name="userAccount"
          :rules="[
            { required: true, message: '请输入账号' },
            { min: 4, max: 20, message: '账号长度应为 4～20 个字符' },
          ]"
        >
          <a-input
            v-model:value="formState.userAccount"
            size="large"
            placeholder="请输入账号"
            allow-clear
          />
        </a-form-item>

        <a-form-item
          label="密码"
          name="userPassword"
          :rules="[
            { required: true, message: '请输入密码' },
            { min: 8, max: 20, message: '密码长度应为 8～20 个字符' },
          ]"
        >
          <a-input-password
            v-model:value="formState.userPassword"
            size="large"
            placeholder="请输入密码"
          />
        </a-form-item>

        <div class="login-options">
          <a-checkbox v-model:checked="formState.remember">
            记住我
          </a-checkbox>
        </div>

        <a-form-item class="submit-item">
          <a-button
            type="primary"
            html-type="submit"
            size="large"
            block
            :loading="submitting"
          >
            登录
          </a-button>
        </a-form-item>
      </a-form>

      <div class="register-link">
        还没有账号？
        <a @click="goToRegister">立即注册</a>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { useRouter } from 'vue-router'
import { userLogin } from '@/api/userController'
import { useLoginUserStore } from '@/stores/user'

type LoginFormState = Required<
  Pick<API.UserLoginRequest, 'userAccount' | 'userPassword'>
> & {
  remember: boolean
}

const router = useRouter()
const loginUserStore = useLoginUserStore()
const submitting = ref(false)

const formState = reactive<LoginFormState>({
  userAccount: '',
  userPassword: '',
  remember: true,
})

const onFinish = async () => {
  if (submitting.value) {
    return
  }

  submitting.value = true

  try {
    const res = await userLogin({
      userAccount: formState.userAccount.trim(),
      userPassword: formState.userPassword,
    })

    if (res.data.code === 0 && res.data.data) {
      await loginUserStore.fetchLoginUser()
      message.success('登录成功')
      await router.replace('/')
      return
    }

    message.error(res.data.message || '登录失败')
  } catch (error) {
    console.error('登录请求失败：', error)
    message.error('请求失败，请检查后端服务')
  } finally {
    submitting.value = false
  }
}

const onFinishFailed = () => {
  message.warning('请先正确填写登录信息')
}

const goToRegister = () => {
  router.push('/user/register')
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: calc(100vh - 180px);
  padding: 48px 16px;
  box-sizing: border-box;
  background:
    radial-gradient(
      circle at top left,
      rgba(22, 119, 255, 0.12),
      transparent 32%
    ),
    linear-gradient(135deg, #f7faff 0%, #f5f5f5 100%);
}

.login-card {
  width: 100%;
  max-width: 440px;
  padding: 36px 40px;
  box-sizing: border-box;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
}

.login-header {
  margin-bottom: 28px;
  text-align: center;
}

.login-header h1 {
  margin: 0 0 8px;
  color: #1f1f1f;
  font-size: 28px;
  font-weight: 600;
}

.login-header p {
  margin: 0;
  color: #8c8c8c;
  font-size: 14px;
}

.login-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -4px 0 20px;
}

.submit-item {
  margin-bottom: 18px;
}

.register-link {
  color: #8c8c8c;
  font-size: 14px;
  text-align: center;
}

.register-link a {
  color: #1677ff;
  cursor: pointer;
}

.register-link a:hover {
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
  .login-page {
    padding: 24px 12px;
  }

  .login-card {
    padding: 28px 20px;
    border-radius: 12px;
  }

  .login-header h1 {
    font-size: 24px;
  }
}
</style>