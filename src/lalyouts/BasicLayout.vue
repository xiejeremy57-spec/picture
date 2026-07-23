<template>
  <div id="BasicLayout">
    <a-layout class="layout">
      <a-layout-header class="header">
        <!-- 左侧 Logo -->
        <div class="logo">
          <img :src="websiteIcon" alt="网站图标" />
          <span class="website-name">云图库</span>
        </div>

        <!-- 中间导航 -->
        <GlobalHeader class="global-header" />

        <!-- 右侧登录 -->
        <div class="login-button">
          <div v-if = "loginUserStore.loginUser.id">
            <span>欢迎，{{ loginUserStore.loginUser.username ?? '用户' }}</span>
          </div>
          <div v-else>
            <a-button type="primary">登录</a-button>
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
import GlobalHeader from '@/components/GlobalHeader.vue'
import websiteIcon from '@/assets/website_icon.svg'
import {useLoginUserStore } from '@/stores/user';

const loginUserStore = useLoginUserStore();
</script>

<style scoped>
#BasicLayout .layout {
  min-height: 100vh;
}

#BasicLayout .header {
  display: flex;
  align-items: center;
  width: 100%;
  height: 64px;
  padding: 0 20px;
  gap: 16px;
  box-sizing: border-box;
  line-height: normal;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

#BasicLayout .logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 8px;
}

#BasicLayout .logo img {
  display: block;
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 50%;
}

#BasicLayout .website-name {
  color: #001529;
  font-size: 20px;
  font-weight: 600;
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
}

#BasicLayout .content {
  min-height: 280px;
  margin: 24px 16px 0;
  padding: 24px;
  background: #fff;
}

#BasicLayout .footer {
  padding: 16px;
  text-align: center;
  background: #efefef;
}

/* 平板和较小窗口 */
@media screen and (max-width: 768px) {
  #BasicLayout .header {
    padding: 0 12px;
    gap: 8px;
  }

  #BasicLayout .website-name {
    display: none;
  }

  #BasicLayout .logo img {
    width: 34px;
    height: 34px;
  }

  #BasicLayout .content {
    margin: 12px 8px 0;
    padding: 16px;
  }
}

/* 手机尺寸 */
@media screen and (max-width: 480px) {
  #BasicLayout .header {
    padding: 0 8px;
    gap: 4px;
  }

  #BasicLayout .logo img {
    width: 30px;
    height: 30px;
  }

  #BasicLayout .login-button :deep(.ant-btn) {
    padding: 0 10px;
  }
}
</style>