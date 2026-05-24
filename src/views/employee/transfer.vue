<template>
  <div class="transfer-container">


    <!-- 数据表格 -->
    <el-table
      :data="transferList"
      v-loading="loading"
      border
      style="width: 100%"
    >
      <el-table-column prop="employeeName" label="姓名" width="120" />
      <el-table-column prop="transferType" label="调动类型" width="120">
        <template slot-scope="scope">
          <el-tag :type="getTransferTypeTag(scope.row.transferType)">
            {{ getTransferTypeName(scope.row.transferType) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="transferReason" label="调动原因" width="150" show-overflow-tooltip />
      <el-table-column prop="originalDepartmentName" label="原所属部门" width="150" />
      <el-table-column prop="newDepartmentName" label="调动部门" width="150" />
      <el-table-column prop="originalPositionName" label="原岗位" width="150" />
      <el-table-column prop="newPositionName" label="调动岗位" width="150" />
      <el-table-column prop="originalGradeName" label="原职级" width="120" />
      <el-table-column prop="newGradeName" label="调动职级" width="120" />
      <el-table-column prop="originalJobTitle" label="原职务" width="120" />
      <el-table-column label="操作" width="180" fixed="right">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handleViewDetail(scope.row)">详情</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <div class="pagination-container">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pagination.pageNum"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pagination.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
      />
    </div>

    <!-- 新增调动对话框 -->
    <el-dialog
      title="新增调动"
      :visible.sync="showAddDialog"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="addForm"
        :model="addForm"
        :rules="addRules"
        label-width="120px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="员工姓名" prop="employeeId">
              <el-select
                v-model="addForm.employeeId"
                placeholder="请选择员工"
                filterable
                @change="handleEmployeeSelect"
              >
                <el-option
                  v-for="emp in employeeList"
                  :key="emp.id"
                  :label="emp.name"
                  :value="emp.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="调动类型" prop="transferType">
              <el-select v-model="addForm.transferType" placeholder="请选择调动类型">
                <el-option label="调岗" value="TRANSFER" />
                <el-option label="晋升" value="PROMOTION" />
                <el-option label="降级" value="DEMOTION" />
                <el-option label="转正" value="CONFIRM" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="调动原因" prop="transferReason">
              <el-input
                v-model="addForm.transferReason"
                type="textarea"
                :rows="3"
                placeholder="请输入调动原因"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">调动前信息</el-divider>

        <el-row>
          <el-col :span="12">
            <el-form-item label="原所属部门">
              <el-input v-model="addForm.originalDepartmentName" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原岗位">
              <el-input v-model="addForm.originalPositionName" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="原职级">
              <el-input v-model="addForm.originalGradeName" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原职务">
              <el-input v-model="addForm.originalJobTitle" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">调动后信息</el-divider>

        <el-row>
          <el-col :span="12">
            <el-form-item label="调动部门" prop="newDepartmentId">
              <el-select v-model="addForm.newDepartmentId" placeholder="请选择部门">
                <el-option
                  v-for="dept in departmentList"
                  :key="dept.id"
                  :label="dept.name"
                  :value="dept.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="调动岗位" prop="newPositionId">
              <el-select v-model="addForm.newPositionId" placeholder="请选择岗位">
                <el-option
                  v-for="post in postList"
                  :key="post.id"
                  :label="post.name"
                  :value="post.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="调动职级" prop="newGradeId">
              <el-select v-model="addForm.newGradeId" placeholder="请选择职级">
                <el-option
                  v-for="grade in gradeList"
                  :key="grade.id"
                  :label="grade.name"
                  :value="grade.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="调动职务" prop="newJobTitle">
              <el-input v-model="addForm.newJobTitle" placeholder="请输入调动职务" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="生效日期" prop="effectiveDate">
              <el-date-picker
                v-model="addForm.effectiveDate"
                type="date"
                placeholder="选择生效日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="showAddDialog = false">取 消</el-button>
        <el-button type="primary" @click="handleAddSubmit" :loading="submitLoading">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getTransferPage, createTransfer, cancelTransfer, getTransferTypes } from '@/api/transfer'
import { getEmployeePage } from '@/api/employee'
import { getDepartmentList, getCompanyList, getDepartmentListByCompany } from '@/api/department'
import request from '@/utils/request'

export default {
  name: 'TransferRecord',
  data() {
    return {
      searchForm: {
        name: '',
        companyId: null,
        departmentId: null,
        gradeId: null,
        postId: null
      },
      companyList: [],

      filteredDepartmentList: [],
      transferList: [],
      loading: false,
      pagination: {
        pageNum: 1,
        pageSize: 50,
        total: 0
      },
      employeeList: [],
      postList: [],
      gradeList: [],
      transferTypes: [],
      showAddDialog: false,
      submitLoading: false,
      addForm: {
        employeeId: null,
        employeeName: '',
        transferType: '',
        transferReason: '',
        originalDepartmentId: null,
        originalDepartmentName: '',
        originalPositionId: null,
        originalPositionName: '',
        originalGradeId: null,
        originalGradeName: '',
        originalJobTitle: '',
        newDepartmentId: null,
        newDepartmentName: '',
        newPositionId: null,
        newPositionName: '',
        newGradeId: null,
        newGradeName: '',
        newJobTitle: '',
        effectiveDate: ''
      },
      addRules: {
        employeeId: [
          { required: true, message: '请选择员工', trigger: 'change' }
        ],
        transferType: [
          { required: true, message: '请选择调动类型', trigger: 'change' }
        ],
        transferReason: [
          { required: true, message: '请输入调动原因', trigger: 'blur' }
        ],
        newDepartmentId: [
          { required: true, message: '请选择调动部门', trigger: 'change' }
        ],
        newPositionId: [
          { required: true, message: '请选择调动岗位', trigger: 'change' }
        ],
        newGradeId: [
          { required: true, message: '请选择调动职级', trigger: 'change' }
        ],
        effectiveDate: [
          { required: true, message: '请选择生效日期', trigger: 'change' }
        ]
      }
    }
  },
  mounted() {
    this.loadTransferList()
    this.loadCompanyList()
    this.loadDepartmentList()
    this.loadEmployeeList()
    this.loadPostList()
    this.loadGradeList()
    this.loadTransferTypes()
  },
  methods: {
    async loadTransferList() {
      this.loading = true
      try {
        const params = {
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          name: this.searchForm.name || null,
          companyId: this.searchForm.companyId || null,
          departmentId: this.searchForm.departmentId || null,
          gradeId: this.searchForm.gradeId || null,
          postId: this.searchForm.postId || null
        }
        const res = await getTransferPage(params)
        this.transferList = res.data.list || []
        this.pagination.total = res.data.total || 0
      } catch (error) {
        this.$message.error('加载调动记录列表失败')
      } finally {
        this.loading = false
      }
    },

    async loadCompanyList() {
      try {
        const res = await getCompanyList()
        this.companyList = res.data || []
      } catch (error) {
        console.error('加载公司列表失败', error)
      }
    },

    async loadDepartmentList() {
      try {
        const res = await getDepartmentList()
        this.departmentList = res.data || []
        // 初始化时显示所有部门
        this.filteredDepartmentList = this.departmentList
      } catch (error) {
        console.error('加载部门列表失败', error)
      }
    },

    async loadEmployeeList() {
      try {
        const res = await getEmployeePage({
          pageNum: 1,
          pageSize: 1000,
          status: 1 // 只加载在职员工
        })
        this.employeeList = res.data.list || []
      } catch (error) {
        console.error('加载员工列表失败', error)
      }
    },

    async loadPostList() {
      try {
        const res = await request({
          url: '/admin/post/all',
          method: 'get'
        })
        this.postList = res.data || []
      } catch (error) {
        console.error('加载岗位列表失败', error)
      }
    },

    async loadGradeList() {
      try {
        const res = await request({
          url: '/admin/grade/all',
          method: 'get'
        })
        this.gradeList = res.data || []
      } catch (error) {
        console.error('加载职级列表失败', error)
      }
    },

    async loadTransferTypes() {
      try {
        const res = await getTransferTypes()
        this.transferTypes = res.data || []
      } catch (error) {
        console.error('加载调动类型失败', error)
      }
    },

    // 公司选择改变时触发
    handleCompanyChange(companyId) {
      // 重置部门筛选
      this.searchForm.departmentId = null
      
      if (!companyId) {
        // 如果没有选择公司，显示所有部门
        this.filteredDepartmentList = this.departmentList
      } else {
        // 根据选择的公司筛选部门
        this.filteredDepartmentList = this.departmentList.filter(
          dept => dept.companyid === companyId
        )
      }
      
      // 执行查询
      this.handleSearch()
    },

    handleSearch() {
      this.pagination.pageNum = 1
      this.loadTransferList()
    },

    handleReset() {
      this.searchForm = {
        name: '',
        companyId: null,
        departmentId: null,
        gradeId: null,
        postId: null
      }
      // 重置部门列表为所有部门
      this.filteredDepartmentList = this.departmentList
      this.pagination.pageNum = 1
      this.loadTransferList()
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadTransferList()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadTransferList()
    },

    handleAdd() {
      this.showAddDialog = true
      this.resetAddForm()
    },

    resetAddForm() {
      this.addForm = {
        employeeId: null,
        employeeName: '',
        transferType: '',
        transferReason: '',
        originalDepartmentId: null,
        originalDepartmentName: '',
        originalPositionId: null,
        originalPositionName: '',
        originalGradeId: null,
        originalGradeName: '',
        originalJobTitle: '',
        newDepartmentId: null,
        newDepartmentName: '',
        newPositionId: null,
        newPositionName: '',
        newGradeId: null,
        newGradeName: '',
        newJobTitle: '',
        effectiveDate: ''
      }
      if (this.$refs.addForm) {
        this.$refs.addForm.resetFields()
      }
    },

    handleEmployeeSelect(employeeId) {
      const employee = this.employeeList.find(emp => emp.id === employeeId)
      if (employee) {
        this.addForm.employeeName = employee.name
        this.addForm.originalDepartmentId = employee.departmentId
        this.addForm.originalDepartmentName = employee.departmentName || ''
        this.addForm.originalPositionId = employee.positionId
        this.addForm.originalPositionName = employee.positionName || ''
        this.addForm.originalGradeId = employee.gradeId
        this.addForm.originalGradeName = employee.gradeName || ''
        this.addForm.originalJobTitle = employee.jobTitle || ''
      }
    },

    async handleAddSubmit() {
      await this.$refs.addForm.validate(async (valid) => {
        if (!valid) return

        this.submitLoading = true
        try {
          // 设置部门、岗位、职级名称
          const dept = this.departmentList.find(d => d.id === this.addForm.newDepartmentId)
          this.addForm.newDepartmentName = dept ? dept.name : ''

          const post = this.postList.find(p => p.id === this.addForm.newPositionId)
          this.addForm.newPositionName = post ? post.name : ''

          const grade = this.gradeList.find(g => g.id === this.addForm.newGradeId)
          this.addForm.newGradeName = grade ? grade.name : ''

          await createTransfer(this.addForm)
          this.$message.success('新增调动成功')
          this.showAddDialog = false
          this.loadTransferList()
        } catch (error) {
          this.$message.error(error.message || '新增调动失败')
        } finally {
          this.submitLoading = false
        }
      })
    },

    handleViewDetail(row) {
      this.$router.push({
        name: 'TransferDetail',
        params: { id: row.id }
      })
    },

    handleCancel(row) {
      this.$confirm('确认取消该调动记录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await cancelTransfer(row.id)
          this.$message.success('取消调动成功')
          this.loadTransferList()
        } catch (error) {
          this.$message.error('取消调动失败')
        }
      }).catch(() => {})
    },

    handleBatchConfirm() {
      this.$message.info('批量转正功能待开发')
    },

    handleImport() {
      this.$message.info('批量导入功能待开发')
    },

    handleExport() {
      this.$message.info('导出功能待开发')
    },

    handleSetting() {
      this.$message.info('设置功能待开发')
    },

    getTransferTypeName(type) {
      const names = {
        'TRANSFER': '调岗',
        'PROMOTION': '晋升',
        'DEMOTION': '降级',
        'CONFIRM': '转正'
      }
      return names[type] || type
    },

    getTransferTypeTag(type) {
      const tags = {
        'TRANSFER': '',
        'PROMOTION': 'success',
        'DEMOTION': 'danger',
        'CONFIRM': 'warning'
      }
      return tags[type] || ''
    }
  }
}
</script>

<style lang="scss" scoped>
.transfer-container {
  padding: 20px;
  background: #f0f2f5;
  min-height: calc(100vh - 84px);
}

.filter-section {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
  margin-bottom: 20px;

  .search-form {
    margin-bottom: 0;
  }
}

.toolbar {
  background: #fff;
  padding: 15px 20px;
  border-radius: 4px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .toolbar-left,
  .toolbar-right {
    display: flex;
    gap: 10px;
  }
}

.pagination-container {
  margin-top: 20px;
  text-align: right;
}
</style>
