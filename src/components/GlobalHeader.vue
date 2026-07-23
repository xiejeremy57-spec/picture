<template>
  <a-menu v-model:selectedKeys="current" mode="horizontal" :items="items" @click="handleClick" />
</template>
<script lang="ts" setup>
import { h, ref } from 'vue';
import { MailOutlined, AppstoreOutlined, SettingOutlined } from '@ant-design/icons-vue';
import type{ MenuProps } from 'ant-design-vue';
import{useRouter} from 'vue-router';

const router = useRouter();
const current = ref<string[]>([]);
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

]);
const handleClick = (e: { key: string }) => {
  current.value = [e.key];
  router.push(e.key);
};
router.afterEach((to) => {
  current.value = [to.path];
});
</script>

