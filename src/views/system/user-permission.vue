<template>
  <div class="user-permission">
    <el-card>
      <div slot="header" class="clearfix">
        <span>用户权限管理</span>
      </div>

      <!-- 搜索栏 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="用户名">
          <el-input v-model="searchForm.username" placeholder="请输入用户名" clearable />
        </el-form-item>
        <el-form-item label="姓名">
          <el-input v-model="searchForm.name" placeholder="请输入姓名" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable style="width: 120px;">
            <el-option label="正常" :value="1" />
            <el-option label="禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 用户列表 -->
      <el-table
        :data="userList"
        style="width: 100%"
        border
        v-loading="loading"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" width="150" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="email" label="邮箱" min-width="180" />
        <el-table-column label="角色" min-width="200">
          <template slot-scope="scope">
            <el-tag
              v-for="role in scope.row.roles"
              :key="role.id"
              size="small"
              style="margin-right: 5px;"
            >
              {{ role.roleName }}
            </el-tag>
            <span v-if="!scope.row.roles || scope.row.roles.length === 0" style="color: #999;">
              未分配
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              @click="handleAssignRoles(scope.row)"
            >
              分配角色
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.currentPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pagination.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
        style="margin-top: 20px; text-align: right;"
      />
    </el-card>

    <!-- 分配角色对话框 -->
    <el-dialog
      title="分配角色"
      :visible.sync="roleDialogVisible"
      width="600px"
    >
      <div v-if="currentUser">
        <p>用户：<strong>{{ currentUser.name }}</strong>（{{ currentUser.username }}）</p>
        <el-checkbox-group v-model="selectedRoleIds" style="margin-top: 20px;">
          <el-checkbox
            v-for="role in allRoles"
            :key="role.id"
            :label="role.id"
            border
            style="margin: 5px;"
          >
            {{ role.roleName }}
          </el-checkbox>
        </el-checkbox-group>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="roleDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitRoleAssignment">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getAllRoles, getRolesByUserId, assignRolesToUser } from '@/api/rbac'
import { getUserList } from '@/api/user'

export default {
  name: 'UserPermission',
  data() {
    return {
      loading: false,
      userList: [],
      allRoles: [],
      searchForm: {
        username: '',
        name: ''
      },
      pagination: {
        currentPage: 1,
        pageSize: 10,
        total: 0
      },
      roleDialogVisible: false,
      currentUser: null,
      selectedRoleIds: []
    }
  },
  created() {
    this.loadUsers()
    this.loadRoles()
  },
  methods: {
    // 加载用户列表
    async loadUsers() {
      this.loading = true
      try {
        const res = await getUserList({
          pageNum: this.pagination.currentPage,
          pageSize: this.pagination.pageSize,
          username: this.searchForm.username,
          name: this.searchForm.name,
          status: this.searchForm.status
        })
        
        if (res.code === 1) {
          this.userList = res.data.list || []
          this.pagination.total = res.data.total || 0
        }
      } catch (error) {
        this.$message.error('加载用户列表失败')
      } finally {
        this.loading = false
      }
    },

    // 加载所有角色
    async loadRoles() {
      try {
        const res = await getAllRoles()
        if (res.code === 1) {
          this.allRoles = res.data
        }
      } catch (error) {
        this.$message.error('加载角色列表失败')
      }
    },

    // 搜索
    handleSearch() {
      this.pagination.currentPage = 1
      this.loadUsers()
    },

    // 重置
    handleReset() {
      this.searchForm = {
        username: '',
        name: '',
        status: null
      }
      this.pagination.currentPage = 1
      this.loadUsers()
    },

    // 分页大小改变
    handleSizeChange(val) {
      this.pagination.pageSize = val
      this.loadUsers()
    },

    // 页码改变
    handleCurrentChange(val) {
      this.pagination.currentPage = val
      this.loadUsers()
    },

    // 分配角色
    async handleAssignRoles(user) {
      this.currentUser = user
      this.roleDialogVisible = true
      
      // 获取用户当前的角色
      try {
        const res = await getRolesByUserId(user.id)
        if (res.code === 1) {
          this.selectedRoleIds = res.data.map(r => r.id)
        }
      } catch (error) {
        this.$message.error('加载用户角色失败')
      }
    },

    // 提交角色分配
    async submitRoleAssignment() {
      try {
        await assignRolesToUser({
          userId: this.currentUser.id,
          roleIds: this.selectedRoleIds
        })
        this.$message.success('角色分配成功')
        this.roleDialogVisible = false
        this.loadUsers()
      } catch (error) {
        this.$message.error('角色分配失败')
      }
    }
  }
}
</script>

<style scoped>
.user-permission {
  padding: 20px;
}

.search-form {
  margin-bottom: 20px;
}
</style>