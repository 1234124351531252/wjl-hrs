<template>
  <div class="role-management">
    <el-card>
      <div slot="header" class="clearfix">
        <span>角色管理</span>
        <el-button style="float: right; padding: 3px 0" type="text" @click="handleAddRole">
          <i class="el-icon-plus"></i> 新增角色
        </el-button>
      </div>

      <!-- 角色列表 -->
      <el-table
        :data="roleList"
        style="width: 100%"
        border
        v-loading="loading"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="roleName" label="角色名称" width="150" />
        <el-table-column prop="roleCode" label="角色编码" width="150" />
        <el-table-column prop="description" label="描述" min-width="200" />
        <el-table-column prop="status" label="状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status === 1 ? 'success' : 'info'" size="small">
              {{ scope.row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column label="操作" width="250" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              @click="handleAssignPermissions(scope.row)"
            >
              分配权限
            </el-button>
            <el-button
              size="mini"
              type="warning"
              @click="handleEditRole(scope.row)"
            >
              编辑
            </el-button>
            <el-button
              size="mini"
              type="danger"
              @click="handleDeleteRole(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑角色对话框 -->
    <el-dialog
      :title="roleForm.id ? '编辑角色' : '新增角色'"
      :visible.sync="roleDialogVisible"
      width="600px"
    >
      <el-form :model="roleForm" :rules="roleRules" ref="roleForm" label-width="100px">
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="roleForm.roleName" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色编码" prop="roleCode">
          <el-input v-model="roleForm.roleCode" placeholder="请输入角色编码" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="roleForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入角色描述"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="roleForm.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="roleForm.sort" :min="0" :max="999" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="roleDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitRoleForm">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 分配权限对话框 -->
    <el-dialog
      title="分配权限"
      :visible.sync="permissionDialogVisible"
      width="800px"
    >
      <div v-if="currentRole">
        <p>当前角色：<strong>{{ currentRole.roleName }}</strong></p>
        <el-tree
          ref="permissionTree"
          :data="permissionTree"
          show-checkbox
          node-key="id"
          :props="defaultProps"
          :default-checked-keys="checkedPermissionIds"
          style="margin-top: 20px;"
        />
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="permissionDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitPermissionAssignment">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  getAllRoles,
  createRole,
  updateRole,
  deleteRole,
  getAllPermissions,
  getPermissionsByRoleId,
  assignPermissionsToRole
} from '@/api/rbac'

export default {
  name: 'RoleManagement',
  data() {
    return {
      loading: false,
      roleList: [],
      roleDialogVisible: false,
      permissionDialogVisible: false,
      currentRole: null,
      permissionTree: [],
      checkedPermissionIds: [],
      defaultProps: {
        children: 'children',
        label: 'permissionName'
      },
      roleForm: {
        id: null,
        roleName: '',
        roleCode: '',
        description: '',
        status: 1,
        sort: 0
      },
      roleRules: {
        roleName: [
          { required: true, message: '请输入角色名称', trigger: 'blur' }
        ],
        roleCode: [
          { required: true, message: '请输入角色编码', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    this.loadRoles()
    this.loadPermissions()
  },
  methods: {
    // 加载角色列表
    async loadRoles() {
      this.loading = true
      try {
        const res = await getAllRoles()
        if (res.code === 1) {
          this.roleList = res.data
        }
      } catch (error) {
        this.$message.error('加载角色列表失败')
      } finally {
        this.loading = false
      }
    },

    // 加载权限树
    async loadPermissions() {
      try {
        const res = await getAllPermissions()
        if (res.code === 1) {
          this.permissionTree = this.buildPermissionTree(res.data)
        }
      } catch (error) {
        this.$message.error('加载权限列表失败')
      }
    },

    // 构建权限树
    buildPermissionTree(permissions) {
      const map = {}
      const tree = []

      // 创建映射
      permissions.forEach(item => {
        map[item.id] = { ...item, children: [] }
      })

      // 构建树结构
      permissions.forEach(item => {
        if (item.parentId === 0 || item.parentId === null) {
          tree.push(map[item.id])
        } else {
          if (map[item.parentId]) {
            map[item.parentId].children.push(map[item.id])
          }
        }
      })

      return tree
    },

    // 新增角色
    handleAddRole() {
      this.roleForm = {
        id: null,
        roleName: '',
        roleCode: '',
        description: '',
        status: 1,
        sort: 0
      }
      this.roleDialogVisible = true
      this.$nextTick(() => {
        this.$refs.roleForm && this.$refs.roleForm.clearValidate()
      })
    },

    // 编辑角色
    handleEditRole(row) {
      this.roleForm = { ...row }
      this.roleDialogVisible = true
    },

    // 提交角色表单
    submitRoleForm() {
      this.$refs.roleForm.validate(async (valid) => {
        if (valid) {
          try {
            if (this.roleForm.id) {
              await updateRole(this.roleForm)
              this.$message.success('更新成功')
            } else {
              await createRole(this.roleForm)
              this.$message.success('创建成功')
            }
            this.roleDialogVisible = false
            this.loadRoles()
          } catch (error) {
            this.$message.error('操作失败')
          }
        }
      })
    },

    // 删除角色
    handleDeleteRole(row) {
      this.$confirm(`确定要删除角色"${row.roleName}"吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteRole(row.id)
          this.$message.success('删除成功')
          this.loadRoles()
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    // 分配权限
    async handleAssignPermissions(row) {
      this.currentRole = row
      this.permissionDialogVisible = true
      
      // 加载该角色已有的权限
      try {
        const res = await getPermissionsByRoleId(row.id)
        if (res.code === 1) {
          this.checkedPermissionIds = res.data.map(p => p.id)
        }
      } catch (error) {
        this.$message.error('加载权限失败')
      }
    },

    // 提交权限分配
    async submitPermissionAssignment() {
      const checkedKeys = this.$refs.permissionTree.getCheckedKeys()
      const halfCheckedKeys = this.$refs.permissionTree.getHalfCheckedKeys()
      
      // 合并全选和半选的节点
      const allCheckedKeys = [...checkedKeys, ...halfCheckedKeys]

      try {
        await assignPermissionsToRole({
          roleId: this.currentRole.id,
          permissionIds: allCheckedKeys
        })
        this.$message.success('权限分配成功')
        this.permissionDialogVisible = false
      } catch (error) {
        this.$message.error('权限分配失败')
      }
    }
  }
}
</script>

<style scoped>
.role-management {
  padding: 20px;
}
</style>