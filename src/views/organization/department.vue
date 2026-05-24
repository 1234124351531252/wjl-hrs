<template>
  <div class="department-page">
    <!-- 左侧公司列表 -->
    <div class="left-panel">
      <!-- 公司列表标题 -->
      <div class="panel-header">
        <span class="panel-title">公司列表</span>
        <el-button size="mini" icon="el-icon-refresh" circle @click="loadCompanyList"></el-button>
      </div>
      
      <!-- 加载状态 -->
      <div v-if="companyLoading" class="loading-container">
        <el-skeleton :rows="5" animated />
      </div>
      
      <!-- 公司列表 -->
      <el-menu
        v-else
        :default-active="activeCompanyId"
        class="company-menu"
        @select="handleCompanySelect"
      >
        <el-menu-item
          v-for="company in companyList"
          :key="company.id"
          :index="company.id.toString()"
        >
          <i class="el-icon-s-home"></i>
          <span slot="title" class="company-name">{{ company.name }}</span>
        </el-menu-item>
      </el-menu>
      
      <!-- 空状态 -->
      <div v-if="!companyLoading && companyList.length === 0" class="empty-state">
        <i class="el-icon-folder-delete"></i>
        <p>暂无公司数据</p>
        <el-button type="primary" size="small" @click="handleInitHeadOffice">初始化总公司</el-button>
      </div>
    </div>

    <!-- 右侧内容区 -->
    <div class="right-panel">
      <!-- 顶部工具栏 -->
      <div class="toolbar">
        <div class="toolbar-left">
          <el-button type="primary" size="small" icon="el-icon-plus" @click="handleCreate">新增</el-button>
        </div>
        <div class="toolbar-right">
          <el-input
            v-model="searchText"
            placeholder="名称"
            size="small"
            prefix-icon="el-icon-search"
            clearable
            style="width: 200px; margin-right: 10px;"
          />
          <el-button size="small" icon="el-icon-search" circle></el-button>
          <el-button size="small" icon="el-icon-funnel" circle></el-button>
        </div>
      </div>

      <!-- 表格区域 -->
      <el-table
        :data="tableData"
        style="width: 100%"
        border
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column prop="name" label="名称" width="200">
          <template slot-scope="scope">
            <div class="department-name">
              <i :class="scope.row.type === 'COMPANY' ? 'el-icon-s-home' : 'el-icon-office-building'"></i>
              <span>{{ scope.row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status === 1 ? 'success' : 'info'" size="small">
              {{ scope.row.status === 1 ? '可用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="count" label="在职人数" width="100" align="center">
          <template slot-scope="scope">
            {{ scope.row.count || 0 }}
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column prop="remark" label="备注" min-width="150" />
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small" icon="el-icon-view" @click="handleView(scope.row)">
              查看
            </el-button>
            <el-button type="text" size="small" icon="el-icon-edit" @click="handleEdit(scope.row)">
              修改
            </el-button>
            <el-button type="text" size="small" icon="el-icon-delete" class="delete-btn" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
import {
  getDepartmentTree,
  getDepartmentList,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  autoSortDepartments,
  batchDeleteDepartments,
  initHeadOffice,
  getCompanyList,
  getDepartmentListByCompany
} from '@/api/department'

export default {
  name: 'Department',
  data() {
    return {
      // 公司列表相关
      companyList: [],
      activeCompanyId: '',
      companyLoading: false,
      // 表格相关
      tableData: [],
      selectedRows: [],
      currentParentId: 0,
      searchText: ''
    }
  },
  mounted() {
    this.loadCompanyList()
  },
  watch: {

  },
  methods: {
    // 加载公司列表
    async loadCompanyList() {
      this.companyLoading = true
      try {
        const res = await getCompanyList()
        this.companyList = res.data || []
        console.log('公司列表:', this.companyList)
        
        // 如果有公司且未选择，默认选中第一个
        if (this.companyList.length > 0 && !this.activeCompanyId) {
          this.activeCompanyId = this.companyList[0].id.toString()
          this.loadCompanyDepartments(this.companyList[0].id)
        }
      } catch (error) {
        console.error('加载公司列表失败:', error)
        this.$message.error('加载公司列表失败')
      } finally {
        this.companyLoading = false
      }
    },
    
    // 处理公司选择
    handleCompanySelect(companyId) {
      console.log('选择的公司 ID:', companyId)
      this.activeCompanyId = companyId
      this.loadCompanyDepartments(companyId)
    },
    
    // 加载公司下的部门
    async loadCompanyDepartments(companyId) {
      try {
        const res = await getDepartmentListByCompany(companyId)
        this.tableData = res.data || []
        this.currentParentId = companyId
        console.log('公司下的部门数据:', this.tableData)
      } catch (error) {
        console.error('加载公司部门失败:', error)
        this.$message.error('加载部门失败')
      }
    },
    
    handleCreate() {
      if (!this.activeCompanyId) {
        this.$message.warning('请先选择公司')
        return
      }
      this.$prompt('请输入部门名称', '创建部门', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /.+./,
        inputErrorMessage: '部门名称不能为空'
      }).then(async ({ value }) => {
        try {
          await createDepartment({
            name: value,
            companyid: this.activeCompanyId,  // ✅ 添加公司 ID
            parentId: this.currentParentId,
            type: 'DEPT',
            level: 2,
            status: 1,
            sort: this.tableData.length + 1
          })
          this.$message.success('创建成功')
          this.loadCompanyDepartments(this.activeCompanyId)
        } catch (error) {
          this.$message.error('创建失败：' + error.message)
        }
      }).catch(() => {})
    },
    
    handleMove() {
      if (this.selectedRows.length === 0) {
        this.$message.warning('请选择要移动的部门')
        return
      }
      // TODO: 实现移动对话框
      this.$message.info('移动部门功能开发中')
    },
    
    handleAutoSort() {
      if (!this.activeCompanyId) {
        this.$message.warning('请先选择公司')
        return
      }
      this.$confirm('确认按名称自动排序当前公司下的部门吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await autoSortDepartments(this.currentParentId)
          this.$message.success('排序成功')
          this.loadCompanyDepartments(this.activeCompanyId)
        } catch (error) {
          this.$message.error('排序失败')
        }
      }).catch(() => {})
    },
    
    handleBatchDelete() {
      if (this.selectedRows.length === 0) {
        this.$message.warning('请选择要删除的部门')
        return
      }
      this.$confirm(`确认删除选中的 ${this.selectedRows.length} 个部门吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const ids = this.selectedRows.map(row => row.id)
          await batchDeleteDepartments(ids)
          this.$message.success('删除成功')
          this.loadCompanyDepartments(this.activeCompanyId)
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },
    
    handleSelectionChange(val) {
      this.selectedRows = val
    },
    
    handleView(row) {
      this.$message.info(`查看：${row.name}`)
    },
    
    handleEdit(row) {
      this.$prompt('请输入部门名称', '修改部门', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputValue: row.name,
        inputPattern: /.+/,
        inputErrorMessage: '部门名称不能为空'
      }).then(async ({ value }) => {
        try {
          await updateDepartment({
            id: row.id,
            name: value,
            parentId: row.parentId,
            type: row.type,
            level: row.level,
            status: row.status,
            sort: row.sort,
            remark: row.remark
          })
          this.$message.success('修改成功')
          this.loadCompanyDepartments(this.activeCompanyId)
        } catch (error) {
          this.$message.error('修改失败')
        }
      }).catch(() => {})
    },
    
    handleDelete(row) {
      this.$confirm(`确认删除部门 "${row.name}" 吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteDepartment(row.id)
          this.$message.success('删除成功')
          this.loadCompanyDepartments(this.activeCompanyId)
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },
    
    // 初始化根节点
    async handleInitHeadOffice() {
      try {
        await initHeadOffice()
        this.$message.success('初始化成功')
        this.loadCompanyList()
      } catch (error) {
        this.$message.error('初始化失败：' + error.message)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.department-page {
  display: flex;
  height: calc(100vh - 120px);
  background: #f0f2f5;
  padding: 16px;
  gap: 16px;
}

.left-panel {
  width: 260px;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  overflow-y: auto;
  
  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e4e7ed;
    
    .panel-title {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }
    
    .el-button {
      padding: 8px;
    }
  }
  
  // 加载状态
  .loading-container {
    padding: 12px 0;
  }
  
  // 公司列表菜单
  .company-menu {
    background: transparent;
    
    .el-menu-item {
      height: 48px;
      line-height: 48px;
      border-radius: 6px;
      margin-bottom: 8px;
      transition: all 0.3s;
      
      &:hover {
        background-color: #f5f7fa;
      }
      
      &.is-active {
        background-color: #ecf5ff;
        color: #409EFF;
      }
      
      i {
        font-size: 18px;
        margin-right: 12px;
        color: #909399;
        transition: all 0.3s;
      }
      
      .company-name {
        font-size: 14px;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      
      &.is-active i {
        color: #409EFF;
      }
    }
  }
  
  // 空状态
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    color: #909399;
    
    i {
      font-size: 48px;
      margin-bottom: 16px;
      color: #C0C4CC;
    }
    
    p {
      margin: 0 0 16px 0;
      font-size: 14px;
    }
  }
}

.right-panel {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    
    .toolbar-left {
      display: flex;
      gap: 8px;
      
      .el-button {
        &.el-button--primary {
          background: #ecf5ff;
          border-color: #b3d8ff;
          color: #409EFF;
          
          &:hover {
            background: #409EFF;
            border-color: #409EFF;
            color: #fff;
          }
        }
        
        &.el-button--danger {
          background: #fef0f0;
          border-color: #fde2e2;
          color: #F56C6C;
          
          &:hover {
            background: #F56C6C;
            border-color: #F56C6C;
            color: #fff;
          }
        }
      }
    }
    
    .toolbar-right {
      display: flex;
      align-items: center;
    }
  }
  
  .department-name {
    display: flex;
    align-items: center;
    gap: 8px;
    
    i {
      color: #909399;
    }
  }
  
  .delete-btn {
    color: #F56C6C;
    
    &:hover {
      color: #f54a4a;
    }
  }
  
  ::v-deep .el-table {
    flex: 1;
    
    th {
      background-color: #fafafa;
      color: #606266;
      font-weight: 500;
    }
  }
}
</style>
