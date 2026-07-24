<template>
  <a-menu
    v-model:selectedKeys="current"
    mode="horizontal"
    :items="visibleItems"
    @click="handleClick"
  />
</template>

<script lang="ts" setup>
import { computed, h, ref, watch } from 'vue'
import {
  MailOutlined,
  AppstoreOutlined,
  SettingOutlined
} from '@ant-design/icons-vue'
import type { MenuProps } from 'ant-design-vue'
import { useRoute, useRouter } from 'vue-router'
import { menuToRouterItem } from '@/utils/menuToRouterItem'
import checkAccess from '@/access/checkAccess'
import { useLoginUserStore } from '@/stores/user'

const router = useRouter()
const route = useRoute()
const loginUserStore = useLoginUserStore()

const current = ref<string[]>([])

const items = ref<MenuProps['items']>([
  {
    key: '/',
    icon: () => h(MailOutlined),
    label: '首页',
    title: '首页',
  },
  {
    key: '/about',
    icon: () => h(AppstoreOutlined),
    label: '关于',
    title: '关于',
  },
  {
    key: '/others',
    icon: () => h(SettingOutlined),
    label: '其他',
    title: '其他',
  },
  {
    key: '/admin/user-manage',
    icon: () => h(SettingOutlined),
    label: '用户管理',
    title: '用户管理',
  },
])

watch(
  () => route.path,
  (path) => {
    current.value = [path]
  },
  { immediate: true }
)

const visibleItems = computed(() => {
  return items.value?.filter((menu) => {
    const matchedRoute = menuToRouterItem(menu)

    if (!matchedRoute) {
      console.warn('菜单没有匹配到路由：', menu?.key)
      return false
    }

    if (matchedRoute.meta?.hideInMenu) {
      return false
    }

    return checkAccess(
      loginUserStore.loginUser,
      matchedRoute.meta?.access as string
    )
  })
})

const handleClick: MenuProps['onClick'] = ({ key }) => {
  router.push(String(key))
}
</script>