<template>
  <div class="employee-archive-container">


    <!-- 筛选区域 -->
    <div class="filter-section">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="姓名">
          <el-input 
            v-model="filterForm.name" 
            placeholder="请输入" 
            clearable
            @keyup.enter.native="handleSearch"
          ></el-input>
        </el-form-item>
        
        <el-form-item label="公司">
          <el-select 
            v-model="filterForm.companyId"
            placeholder="请选择" 
            clearable
            filterable
            @change="handleCompanyChange"
          >
            <el-option
              v-for="company in companyList"
              :key="company.id"
              :label="company.name"
              :value="company.id"
            ></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="部门">
          <el-select 
            v-model="filterForm.departmentId" 
            placeholder="请选择" 
            clearable
            filterable
            :disabled="!filterForm.companyId"
            @change="handleSearch"
          >
            <el-option
              v-for="dept in filteredDepartmentList"
              :key="dept.id"
              :label="dept.name"
              :value="dept.id"
            ></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="职级">
          <el-select 
            v-model="filterForm.gradeId" 
            placeholder="请选择" 
            clearable
            filterable
            @change="handleSearch"
          >
            <el-option
              v-for="grade in gradeList"
              :key="grade.id"
              :label="grade.name"
              :value="grade.id"
            ></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="岗位">
          <el-select 
            v-model="filterForm.postId" 
            placeholder="请选择" 
            clearable
            filterable
            @change="handleSearch"
          >
            <el-option
              v-for="post in postList"
              :key="post.id"
              :label="post.name"
              :value="post.id"
            ></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item>
          <el-button @click="handleReset">重置</el-button>
          <el-button type="primary" @click="handleSearch">查询</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 操作按钮区域 -->
    <div class="toolbar-section">
      <div class="toolbar-left">
        <el-button type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        <el-button icon="el-icon-delete" @click="handleBatchDelete" :disabled="selectedIds.length === 0">批量删除</el-button>
      </div>

    </div>

    <!-- 数据表格 -->
    <el-table
      :data="employeeList"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      border
      style="width: 100%"
    >
      <el-table-column type="selection" width="55" align="center"></el-table-column>
      
      <el-table-column prop="name" label="姓名" width="120" align="center">
        <template slot-scope="scope">
          <div class="employee-info">
            <el-avatar :size="32" :src="scope.row.avatar" style="margin-right: 8px;"></el-avatar>
            <span>{{ scope.row.name }}</span>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column prop="departmentName" label="部门" width="150" align="center"></el-table-column>
      
      <el-table-column prop="phone" label="手机号码" width="130" align="center"></el-table-column>
      
      <el-table-column prop="positionName" label="岗位" width="150" align="center"></el-table-column>
      
      <el-table-column prop="workNature" label="工作性质" width="120" align="center">
        <template slot-scope="scope">
          <el-tag :type="getWorkNatureType(scope.row.workNature)" size="small">
            {{ getWorkNatureName(scope.row.workNature) }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column prop="contractNo" label="合同编号" width="150" align="center"></el-table-column>
      
      <el-table-column prop="contractEntity" label="合同主体" width="200" align="center"></el-table-column>
      
      <el-table-column prop="contractType" label="合同类型" width="120" align="center">
        <template slot-scope="scope">
          <el-tag :type="getContractTypeTag(scope.row.contractType)" size="small">
            {{ getContractTypeName(scope.row.contractType) }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column prop="signType" label="签订类型" width="120" align="center">
        <template slot-scope="scope">
          <el-tag :type="getSignTypeTag(scope.row.signType)" size="small">
            {{ getSignTypeName(scope.row.signType) }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column label="操作" width="200" align="center" fixed="right">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handleView(scope.row)">详情</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination-section">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.pageNum"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pagination.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { getEmployeePage, deleteEmployee, batchDeleteEmployee } from '@/api/employee'
import { getDepartmentList } from '@/api/department'

export default {
  name: 'EmployeeArchive',
  data() {
    return {
      activeTab: 'basic',
      loading: false,
      filterForm: {
        name: '',
        phone: '',
        companyId: null,
        departmentId: null,
        gradeId: null,
        postId: null
      },
      companyList: [],
      departmentList: [],
      filteredDepartmentList: [],
      gradeList: [],
      postList: [],
      employeeList: [],
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      }
    }
  },
  created() {
    this.loadCompanyList()
    this.loadDepartmentList()
    this.loadGradeList()
    this.loadPostList()
    this.loadEmployeeList()
  },
  methods: {
    // 加载公司列表
    async loadCompanyList() {
      try {
        const { getCompanyList } = await import('@/api/company')
        const response = await getCompanyList()
        if (response.code === 1) {
          this.companyList = response.data || []
        }
      } catch (error) {
        console.error('加载公司列表失败:', error)
      }
    },

    // 加载部门列表
    async loadDepartmentList() {
      try {
        const response = await getDepartmentList()
        if (response.code === 1) {
          this.departmentList = response.data || []
          // 初始化时显示所有部门
          this.filteredDepartmentList = this.departmentList
        }
      } catch (error) {
        console.error('加载部门列表失败:', error)
      }
    },

    // 加载职级列表
    async loadGradeList() {
      try {
        const { getAllGrades } = await import('@/api/grade')
        const response = await getAllGrades()
        if (response.code === 1) {
          this.gradeList = response.data || []
        }
      } catch (error) {
        console.error('加载职级列表失败:', error)
      }
    },

    // 加载岗位列表
    async loadPostList() {
      try {
        const { getAllPosts } = await import('@/api/post')
        const response = await getAllPosts()
        if (response.code === 1) {
          this.postList = response.data || []
        }
      } catch (error) {
        console.error('加载岗位列表失败:', error)
      }
    },

    // 加载员工列表
    async loadEmployeeList() {
      this.loading = true
      try {
        const params = {
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          name: this.filterForm.name,
          phone: this.filterForm.phone,
          departmentId: this.filterForm.departmentId,
          gradeId: this.filterForm.gradeId,
          postId: this.filterForm.postId
        }
        
        const response = await getEmployeePage(params)
        if (response.code === 1) {
          // 后端返回的是 list，不是 records
          this.employeeList = response.data.list || []
          this.pagination.total = response.data.total || 0
        }
      } catch (error) {
        this.$message.error('加载员工列表失败')
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    // 搜索
    handleSearch() {
      this.pagination.pageNum = 1
      this.loadEmployeeList()
    },

    // 公司选择改变时触发
    handleCompanyChange(companyId) {
      // 清空部门筛选条件
      this.filterForm.departmentId = null
      
      if (!companyId) {
        // 未选择公司，显示所有部门
        this.filteredDepartmentList = this.departmentList
      } else {
        // 根据选中的公司过滤部门列表
        this.filteredDepartmentList = this.departmentList.filter(
          dept => dept.companyid === companyId
        )
      }
      
      // 自动触发查询
      this.handleSearch()
    },

    // 重置
    handleReset() {
      this.filterForm = {
        name: '',
        phone: '',
        companyId: null,
        departmentId: null,
        gradeId: null,
        postId: null
      }
      // 重置部门列表为所有部门
      this.filteredDepartmentList = this.departmentList
      this.handleSearch()
    },

    // 新增
    handleAdd() {
      this.$message.info('新增功能待实现')
    },

    // 查看详情
    handleView(row) {
      this.$router.push({
        path: '/employee/profile-detail',
        query: { id: row.id, mode: 'view' }
      })
    },

    // 编辑/续签
    handleEdit(row) {
      this.$router.push({
        path: '/employee/profile-detail',
        query: { id: row.id, mode: 'edit' }
      })
    },

    // 批量删除
    handleBatchDelete() {
      if (this.selectedIds.length === 0) {
        this.$message.warning('请选择要删除的员工')
        return
      }
      
      this.$confirm('确定要删除选中的员工吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const response = await batchDeleteEmployee(this.selectedIds)
          if (response.code === 1) {
            this.$message.success('删除成功')
            this.loadEmployeeList()
          } else {
            this.$message.error(response.msg || '删除失败')
          }
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    // 导出
    handleExport(command) {
      this.$message.info(`导出${command.toUpperCase()}功能待实现`)
    },

    // 选择变化
    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    // 分页大小变化
    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.loadEmployeeList()
    },

    // 页码变化
    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadEmployeeList()
    },

    // 工作性质类型
    getWorkNatureType(nature) {
      const typeMap = {
        '正式': 'success',
        '劳务': 'warning',
        '外包': 'info'
      }
      return typeMap[nature] || ''
    },

    // 工作性质名称
    getWorkNatureName(nature) {
      const nameMap = {
        '1': '正式',
        '2': '外包',
        '3': '实习生'
      }
      return nameMap[nature] || nature || '未知'
    },

    // 合同类型标签
    getContractTypeTag(type) {
      const tagMap = {
        '劳动合同': 'success',
        '劳务派遣合同': 'warning',
        '外包协议': 'info'
      }
      return tagMap[type] || ''
    },

    getSignTypeTag(type) {
      const tagMap = {
        '1': 'success',
        '2': 'info'
      }
      return tagMap[type] || ''
    },


    // 合同类型名称
    getContractTypeName(type) {
      const nameMap = {
        '1': '劳动合同',
        '3': '实习生协议',
        '2': '外包协议'
      }
      return nameMap[type] || type || '未知'
    },

    // 签订类型名称
    getSignTypeName(type) {
      const nameMap = {
        '1': '初次签订',
        '2': '续签'
      }
      return nameMap[type] || type || '未知'
    }
  }
}
</script>

<style scoped>
.employee-archive-container {
  padding: 20px;
  background: #fff;
}

.archive-tabs {
  margin-bottom: 20px;
}

.filter-section {
  padding: 20px;
  background: #f5f7fa;
  border-radius: 4px;
  margin-bottom: 20px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-form .el-form-item {
  margin-bottom: 10px;
}

.filter-form .el-input {
  width: 200px;
}

.filter-form .el-select {
  width: 200px;
}

.toolbar-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.toolbar-left {
  display: flex;
  gap: 10px;
}

.toolbar-right {
  display: flex;
  gap: 10px;
}

.employee-info {
  display: flex;
  align-items: center;
  justify-content: center;
}

.pagination-section {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
