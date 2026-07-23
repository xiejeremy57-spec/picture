<template>
  <div class="login-form">
    <a-form
      :model="formState"
      name="login"
      :label-col="{ span: 6 }"
      :wrapper-col="{ span: 18 }"
      autocomplete="off"
      @finish="onFinish"
      @finishFailed="onFinishFailed"
    >
      <a-form-item
        label="账号"
        name="userAccount"
        :rules="[{ required: true, message: '请输入账号' }]"
      >
        <a-input
          v-model:value="formState.userAccount"
          placeholder="请输入账号"
        />
      </a-form-item>

      <a-form-item
        label="密码"
        name="userPassword"
        :rules="[{ required: true, message: '请输入密码' }]"
      >
        <a-input-password
          v-model:value="formState.userPassword"
          placeholder="请输入密码"
        />
      </a-form-item>

      <a-form-item name="remember" :wrapper-col="{ offset: 6, span: 18 }">
        <a-checkbox v-model:checked="formState.remember">
          记住我
        </a-checkbox>
      </a-form-item>

      <a-form-item :wrapper-col="{ offset: 6, span: 18 }">
        <a-button type="primary" html-type="submit">
          登录
        </a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { message } from 'ant-design-vue'
import { userLogin } from '@/api/userController'

type LoginFormState = Required<
  Pick<API.UserLoginRequest, 'userAccount' | 'userPassword'>
> & {
  remember: boolean
}

const formState = reactive<LoginFormState>({
  userAccount: '',
  userPassword: '',
  remember: true,
})

const onFinish = async () => {
  try {
    const res = await userLogin({
      userAccount: formState.userAccount,
      userPassword: formState.userPassword,
    })

    if (res.data.code === 0 && res.data.data) {
      message.success('登录成功')
      console.log('登录用户：', res.data)
    } else {
      message.error(res.data.message ?? '登录失败')
    }
  } catch (error) {
    console.error(error)
    message.error('请求失败，请检查后端服务')
  }
}

const onFinishFailed = (errorInfo: unknown) => {
  console.log('表单校验失败：', errorInfo)
}
</script>

<style scoped>
.login-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
  background-color: #fff;
}
</style>