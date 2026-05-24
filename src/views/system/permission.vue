<template>
  <div class="permission-management">
    <el-card>
      <div slot="header" class="clearfix">
        <span>权限管理</span>
        <el-button style="float: right; padding: 3px 0" type="text" @click="handleAddPermission">
          <i class="el-icon-plus"></i> 新增权限
        </el-button>
      </div>

      <!-- 权限列表 -->
      <el-table
        :data="permissionList"
        style="width: 100%"
        border
        v-loading="loading"
        row-key="id"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
      >
        <el-table-column prop="permissionName" label="权限名称" min-width="200">
          <template slot-scope="scope">
            <i :class="scope.row.icon" v-if="scope.row.icon" style="margin-right: 5px;"></i>
            {{ scope.row.permissionName }}
          </template>
        </el-table-column>
        <el-table-column prop="permissionCode" label="权限编码" width="200" />
        <el-table-column prop="permissionType" label="类型" width="100">
          <template slot-scope="scope">
            <el-tag size="small" :type="getPermissionTypeColor(scope.row.permissionType)">
              {{ getPermissionTypeName(scope.row.permissionType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="path" label="路由路径" width="200" />
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column prop="status" label="状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status === 1 ? 'success' : 'info'" size="small">
              {{ scope.row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              @click="handleEditPermission(scope.row)"
            >
              编辑
            </el-button>
            <el-button
              size="mini"
              type="danger"
              @click="handleDeletePermission(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增/编辑权限对话框 -->
    <el-dialog
      :title="permissionForm.id ? '编辑权限' : '新增权限'"
      :visible.sync="permissionDialogVisible"
      width="700px"
    >
      <el-form :model="permissionForm" :rules="permissionRules" ref="permissionForm" label-width="120px">
        <el-form-item label="权限名称" prop="permissionName">
          <el-input v-model="permissionForm.permissionName" placeholder="请输入权限名称" />
        </el-form-item>
        <el-form-item label="权限编码" prop="permissionCode">
          <el-input v-model="permissionForm.permissionCode" placeholder="请输入权限编码（如：system:user）" />
        </el-form-item>
        <el-form-item label="权限类型" prop="permissionType">
          <el-select v-model="permissionForm.permissionType" placeholder="请选择权限类型">
            <el-option label="菜单" value="MENU" />
            <el-option label="按钮" value="BUTTON" />
            <el-option label="接口" value="API" />
          </el-select>
        </el-form-item>
        <el-form-item label="父级权限" prop="parentId">
          <el-cascader
            v-model="permissionForm.parentId"
            :options="parentPermissionOptions"
            :props="{ checkStrictly: true, value: 'id', label: 'permissionName', children: 'children' }"
            placeholder="请选择父级权限（不选则为顶级）"
            clearable
            style="width: 100%;"
          />
        </el-form-item>
        <el-form-item label="路由路径" prop="path">
          <el-input v-model="permissionForm.path" placeholder="请输入路由路径（如：/system/user）" />
        </el-form-item>
        <el-form-item label="组件路径" prop="component">
          <el-input v-model="permissionForm.component" placeholder="请输入组件路径（如：system/user/index）" />
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <el-input v-model="permissionForm.icon" placeholder="请输入图标类名（如：el-icon-user）" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="permissionForm.sort" :min="0" :max="999" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="permissionForm.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="permissionDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitPermissionForm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  getAllPermissions,
  createPermission,
  updatePermission,
  deletePermission
} from '@/api/rbac'

export default {
  name: 'PermissionManagement',
  data() {
    return {
      loading: false,
      permissionList: [],
      permissionDialogVisible: false,
      permissionForm: {
        id: null,
        permissionName: '',
        permissionCode: '',
        permissionType: 'MENU',
        parentId: 0,
        path: '',
        component: '',
        icon: '',
        sort: 0,
        status: 1
      },
      permissionRules: {
        permissionName: [
          { required: true, message: '请输入权限名称', trigger: 'blur' }
        ],
        permissionCode: [
          { required: true, message: '请输入权限编码', trigger: 'blur' }
        ],
        permissionType: [
          { required: true, message: '请选择权限类型', trigger: 'change' }
        ]
      }
    }
  },
  computed: {
    // 构建父级权限选项（排除当前编辑的权限及其子权限）
    parentPermissionOptions() {
      const buildOptions = (permissions, excludeId = null) => {
        return permissions
          .filter(p => p.id !== excludeId)
          .map(p => ({
            ...p,
            children: p.children && p.children.length > 0
              ? buildOptions(p.children, excludeId)
              : undefined
          }))
      }
      return buildOptions(this.permissionTree, this.permissionForm.id)
    },
    // 构建树形结构
    permissionTree() {
      const map = {}
      const tree = []

      this.permissionList.forEach(item => {
        map[item.id] = { ...item, children: [] }
      })

      this.permissionList.forEach(item => {
        if (item.parentId === 0 || item.parentId === null) {
          tree.push(map[item.id])
        } else {
          if (map[item.parentId]) {
            map[item.parentId].children.push(map[item.id])
          }
        }
      })

      return tree
    }
  },
  created() {
    this.loadPermissions()
  },
  methods: {
    // 加载权限列表
    async loadPermissions() {
      this.loading = true
      try {
        const res = await getAllPermissions()
        if (res.code === 1) {
          this.permissionList = this.buildFlatList(res.data)
        }
      } catch (error) {
        this.$message.error('加载权限列表失败')
      } finally {
        this.loading = false
      }
    },

    // 将树形结构转换为扁平列表（用于表格展示）
    buildFlatList(tree, result = []) {
      tree.forEach(item => {
        result.push(item)
        if (item.children && item.children.length > 0) {
          this.buildFlatList(item.children, result)
        }
      })
      return result
    },

    // 获取权限类型名称
    getPermissionTypeName(type) {
      const typeMap = {
        'MENU': '菜单',
        'BUTTON': '按钮',
        'API': '接口'
      }
      return typeMap[type] || type
    },

    // 获取权限类型颜色
    getPermissionTypeColor(type) {
      const colorMap = {
        'MENU': 'primary',
        'BUTTON': 'success',
        'API': 'warning'
      }
      return colorMap[type] || ''
    },

    // 新增权限
    handleAddPermission() {
      this.permissionForm = {
        id: null,
        permissionName: '',
        permissionCode: '',
        permissionType: 'MENU',
        parentId: 0,
        path: '',
        component: '',
        icon: '',
        sort: 0,
        status: 1
      }
      this.permissionDialogVisible = true
      this.$nextTick(() => {
        this.$refs.permissionForm && this.$refs.permissionForm.clearValidate()
      })
    },

    // 编辑权限
    handleEditPermission(row) {
      this.permissionForm = { ...row }
      this.permissionDialogVisible = true
    },

    // 提交权限表单
    submitPermissionForm() {
      this.$refs.permissionForm.validate(async (valid) => {
        if (valid) {
          try {
            if (this.permissionForm.id) {
              await updatePermission(this.permissionForm)
              this.$message.success('更新成功')
            } else {
              await createPermission(this.permissionForm)
              this.$message.success('创建成功')
            }
            this.permissionDialogVisible = false
            this.loadPermissions()
          } catch (error) {
            this.$message.error('操作失败')
          }
        }
      })
    },

    // 删除权限
    handleDeletePermission(row) {
      this.$confirm(`确定要删除权限"${row.permissionName}"吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deletePermission(row.id)
          this.$message.success('删除成功')
          this.loadPermissions()
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    }
  }
}
</script>

<style scoped>
.permission-management {
  padding: 20px;
}
</style>