<template>
  <div id="BasicLayout">
    <a-layout class="layout">
      <a-layout-header class="header">
        <!-- 左侧 Logo -->
        <div class="logo" @click="goToHome">
          <img :src="websiteIcon" alt="云图库图标" />
          <span class="website-name">云图库</span>
        </div>

        <!-- 中间导航 -->
        <GlobalHeader class="global-header" />

        <!-- 右侧用户区域 -->
        <div class="login-button">
          <a-dropdown
            v-if="loginUserStore.loginUser.id"
            placement="bottomRight"
            :trigger="['click']"
          >
            <button class="user-dropdown" type="button" @click.prevent>
              <span class="welcome-text">
                欢迎，{{ loginUserStore.loginUser.userName || '用户' }}
              </span>
              <DownOutlined class="dropdown-icon" />
            </button>

            <template #overlay>
              <a-menu class="user-menu">
                <a-menu-item key="logout" danger @click="handleLogout">
                  <LogoutOutlined />
                  <span>退出登录</span>
                </a-menu-item>
              </a-menu>
            </template>
          </a-dropdown>

          <div v-else class="auth-actions">
           

            <a-button type="primary" @click="handleLoginClick">
              登录
            </a-button>
          </div>
        </div>
      </a-layout-header>

      <a-layout-content class="content">
        <router-view />
      </a-layout-content>

      <a-layout-footer class="footer">
        云图库 © 2026
      </a-layout-footer>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
import { message } from 'ant-design-vue'
import {
  DownOutlined,
  LogoutOutlined,
} from '@ant-design/icons-vue'
import { useRouter } from 'vue-router'
import GlobalHeader from '@/components/GlobalHeader.vue'
import websiteIcon from '@/assets/website_icon.svg'
import { userLogout } from '@/api/userController'
import { useLoginUserStore } from '@/stores/user'

const router = useRouter()
const loginUserStore = useLoginUserStore()

const goToHome = () => {
  router.push('/')
}



const handleLoginClick = () => {
  router.push('/user/login')
}

const handleLogout = async () => {
  try {
    const res = await userLogout()

    if (res.data.code !== 0) {
      message.error(res.data.message || '退出登录失败')
      return
    }

    loginUserStore.setLoginUser({
      userName: '未登录',
    })

    message.success('已退出登录')
    await router.replace('/user/login')
  } catch (error) {
    console.error('退出登录失败：', error)
    message.error('退出登录失败，请稍后重试')
  }
}
</script>

<style scoped>
#BasicLayout {
  min-height: 100vh;
  background: #f5f5f5;
}

#BasicLayout .layout {
  min-height: 100vh;
  background: transparent;
}

#BasicLayout .header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  width: 100%;
  height: 64px;
  padding: 0 24px;
  gap: 20px;
  box-sizing: border-box;
  line-height: normal;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  backdrop-filter: blur(8px);
}

#BasicLayout .logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 10px;
  cursor: pointer;
}

#BasicLayout .logo img {
  display: block;
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 50%;
}

#BasicLayout .website-name {
  color: #1f1f1f;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 1px;
  white-space: nowrap;
}

#BasicLayout .global-header {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

#BasicLayout .login-button {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin-left: auto;
  color: #333;
  white-space: nowrap;
}

#BasicLayout .auth-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

#BasicLayout .auth-actions :deep(.ant-btn) {
  height: 34px;
  padding: 0 16px;
  border-radius: 6px;
}

#BasicLayout .user-dropdown {
  display: flex;
  align-items: center;
  gap: 7px;
  max-width: 220px;
  height: 38px;
  padding: 0 12px;
  color: #333;
  font: inherit;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  transition:
    color 0.2s,
    background-color 0.2s,
    border-color 0.2s;
}

#BasicLayout .user-dropdown:hover {
  color: #1677ff;
  background: #f5f8ff;
  border-color: #d6e4ff;
}

#BasicLayout .user-dropdown:focus-visible {
  outline: 2px solid rgba(22, 119, 255, 0.25);
  outline-offset: 2px;
}

#BasicLayout .welcome-text {
  min-width: 0;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#BasicLayout .dropdown-icon {
  flex-shrink: 0;
  font-size: 12px;
}

#BasicLayout .user-menu {
  min-width: 150px;
  padding: 6px;
  border-radius: 8px;
}

#BasicLayout .user-menu :deep(.ant-dropdown-menu-item) {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 38px;
  padding: 8px 12px;
  border-radius: 6px;
}

#BasicLayout .content {
  width: calc(100% - 32px);
  min-height: calc(100vh - 184px);
  margin: 24px auto 0;
  padding: 24px;
  box-sizing: border-box;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

#BasicLayout .footer {
  padding: 20px 16px;
  color: #999;
  text-align: center;
  background: transparent;
}

@media screen and (max-width: 768px) {
  #BasicLayout .header {
    height: 60px;
    padding: 0 12px;
    gap: 10px;
  }

  #BasicLayout .website-name {
    display: none;
  }

  #BasicLayout .logo img {
    width: 34px;
    height: 34px;
  }

  #BasicLayout .auth-actions {
    gap: 6px;
  }

  #BasicLayout .auth-actions :deep(.ant-btn) {
    height: 32px;
    padding: 0 12px;
  }

  #BasicLayout .content {
    width: calc(100% - 16px);
    min-height: calc(100vh - 152px);
    margin-top: 12px;
    padding: 16px;
  }
}

@media screen and (max-width: 480px) {
  #BasicLayout .header {
    padding: 0 8px;
    gap: 6px;
  }

  #BasicLayout .logo img {
    width: 30px;
    height: 30px;
  }

  #BasicLayout .auth-actions {
    gap: 4px;
  }

  #BasicLayout .auth-actions :deep(.ant-btn) {
    height: 30px;
    padding: 0 9px;
    font-size: 13px;
  }

  #BasicLayout .user-dropdown {
    max-width: 130px;
    height: 32px;
    padding: 0 8px;
    gap: 4px;
  }

  #BasicLayout .welcome-text {
    max-width: 100px;
    font-size: 13px;
  }

  #BasicLayout .content {
    width: calc(100% - 12px);
    margin-top: 8px;
    padding: 12px;
    border-radius: 6px;
  }

  #BasicLayout .footer {
    padding: 14px 8px;
    font-size: 12px;
  }
}
</style>