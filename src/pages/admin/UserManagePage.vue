<template>
  <a-form layout="inline" :model="searchParams" @finish="doSearch">
  <a-form-item label="账号">
    <a-input v-model:value="searchParams.userAccount" placeholder="输入账号" />
  </a-form-item>
  <a-form-item label="用户名">
    <a-input v-model:value="searchParams.userName" placeholder="输入用户名" />
  </a-form-item>
  <a-form-item>
    <a-button type="primary" html-type="submit">搜索</a-button>
  </a-form-item>
</a-form>

  <div class="user-manage-page">
    <a-table
      row-key="id"
      :columns="columns"
      :data-source="dataList"
      :loading="loading"
      :pagination="pagination"
      :scroll="{ x: 1200 }"
      @change="handleTableChange"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'userAvatar'">
          <a-avatar
            :size="40"
            :src="record.userAvatar"
          >
            {{ record.userName?.charAt(0) || '用' }}
          </a-avatar>
        </template>

        <template v-else-if="column.key === 'userRole'">
          <a-tag :color="record.userRole === 'admin' ? 'red' : 'blue'">
            {{ record.userRole === 'admin' ? '管理员' : '普通用户' }}
          </a-tag>
        </template>

        <template v-else-if="column.key === 'userProfile'">
          <span class="profile-text">
            {{ record.userProfile || '暂无简介' }}
          </span>
        </template>

        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" size="small">
              编辑
            </a-button>
            <a-button type="link" danger size="small" @click="handledeleteUser({ id: record.id })">
              删除
            </a-button>
          </a-space>
        </template>
      </template>
    </a-table>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { listUserVoByPage } from '@/api/userController'
import { deleteUser } from '@/api/userController'
const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 80,
  },
  {
    title: '账号',
    dataIndex: 'userAccount',
    key: 'userAccount',
    width: 140,
  },
  {
    title: '用户名',
    dataIndex: 'userName',
    key: 'userName',
    width: 140,
  },
  {
    title: '头像',
    dataIndex: 'userAvatar',
    key: 'userAvatar',
    width: 90,
  },
  {
    title: '简介',
    dataIndex: 'userProfile',
    key: 'userProfile',
    width: 200,
    ellipsis: true,
  },
  {
    title: '用户角色',
    dataIndex: 'userRole',
    key: 'userRole',
    width: 110,
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    key: 'createTime',
    width: 180,
  },
  {
    title: '更新时间',
    dataIndex: 'updateTime',
    key: 'updateTime',
    width: 180,
  },
  {
    title: '操作',
    key: 'action',
    width: 140,
    fixed: 'right',
  },
]

const dataList = ref<API.UserVO[]>([])
const total = ref(0)
const loading = ref(false)
const handledeleteUser = async (deleteRequest: API.DeleteRequest) => {

const res = await deleteUser(deleteRequest)
  if (res.data.code === 0) {
    message.success('删除用户成功')
    fetchData()
  } else {
    message.error(res.data.message || '删除用户失败')
  }
}

const searchParams = reactive<API.UserQueryRequest>({
  current: 1,
  pageSize: 10,
  userAccount: '',
  userName: '',
})
const doSearch = () => {
  searchParams.current = 1
  fetchData()
}
const pagination = computed(() => ({
  current: searchParams.current,
  pageSize: searchParams.pageSize,
  total: total.value,
  showSizeChanger: true,
  showTotal: (value: number) => `共 ${value} 条`,
}))

const fetchData = async () => {
  loading.value = true

  try {
    const res = await listUserVoByPage({
      ...searchParams,
    })

    if (res.data.code === 0 && res.data.data) {
      dataList.value = res.data.data.records ?? []
      total.value = res.data.data.total ?? 0
      return
    }

    message.error(res.data.message || '获取用户列表失败')
  } catch (error) {
    console.error('获取用户列表失败：', error)
    message.error('获取用户列表失败，请检查后端服务')
  } finally {
    loading.value = false
  }
}

const handleTableChange = (page: {
  current?: number
  pageSize?: number
}) => {
  searchParams.current = page.current ?? 1
  searchParams.pageSize = page.pageSize ?? 10
  fetchData()
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.user-manage-page {
  width: 100%;
}

.profile-text {
  display: inline-block;
  max-width: 180px;
  overflow: hidden;
  color: #666;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>