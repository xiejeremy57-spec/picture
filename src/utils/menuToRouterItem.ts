// src/utils/menuToRouterItem.ts
import type { MenuProps } from 'ant-design-vue'
import router from '@/router'

export const menuToRouterItem = (
  menuItem: NonNullable<MenuProps['items']>[number],
) => {
  const path = String(menuItem?.key ?? '')

  return router
    .getRoutes()
    .find((route) => route.path === path)
}