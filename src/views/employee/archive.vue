<template>
  <div class="employee-container">
    <el-row :gutter="20">
      <!-- 左侧筛选区 -->
      <el-col :span="4">
        <!-- 组织机构树 -->
        <div class="department-panel">
          <div class="panel-header">
            <span class="panel-title">组织机构</span>
          </div>
          <el-tree
            :data="orgTreeData"
            :props="orgTreeProps"
            node-key="id"
            :default-expand-all="false"
            highlight-current
            @node-click="handleOrgNodeClick"
            @node-expand="handleNodeExpand"
          >
            <span class="custom-tree-node" slot-scope="{ node, data }">
              <i v-if="data.type === 'COMPANY'" class="el-icon-office-building" style="color: #409EFF; margin-right: 5px;"></i>
              <i v-else class="el-icon-connection" style="color: #67C23A; margin-right: 5px;"></i>
              <span>{{ node.label }}</span>
              <el-tag v-if="data.type === 'DEPARTMENT' && data.count" size="mini" style="margin-left: 8px;">{{ data.count }}人</el-tag>
            </span>
          </el-tree>
        </div>

        <!-- 员工状态筛选 -->
        <div class="status-panel" style="margin-top: 20px;">
          <div class="panel-header">
            <span class="panel-title">员工状态</span>
          </div>
          <el-menu
            :default-active="activeStatus"
            class="status-menu"
            @select="handleStatusSelect"
          >
            <el-menu-item index="">
              <span>全部状态</span>
              <el-tag size="mini" class="status-count">{{ statusStats.all || 0 }}</el-tag>
            </el-menu-item>
            <el-divider></el-divider>
            <el-menu-item index="1">
              <span style="color: #67C23A;">● 在职</span>
              <el-tag size="mini" type="success" class="status-count">{{ statusStats.active || 0 }}</el-tag>
            </el-menu-item>
            <el-menu-item index="2">
              <span style="color: #E6A23C;">● 试用期</span>
              <el-tag size="mini" type="warning" class="status-count">{{ statusStats.probation || 0 }}</el-tag>
            </el-menu-item>
            <el-menu-item index="0">
              <span style="color: #909399;">● 离职</span>
              <el-tag size="mini" type="info" class="status-count">{{ statusStats.resigned || 0 }}</el-tag>
            </el-menu-item>
          </el-menu>
          
          <!-- 统计信息 -->
          <div class="status-summary" style="margin-top: 15px; padding: 10px; background: #f5f7fa; border-radius: 4px;">
            <div style="font-size: 12px; color: #909399; margin-bottom: 8px;">数据统计</div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <span style="font-size: 12px; color: #606266;">总人数</span>
              <span style="font-size: 12px; font-weight: bold; color: #409EFF;">{{ statusStats.all || 0 }}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <span style="font-size: 12px; color: #606266;">在职率</span>
              <span style="font-size: 12px; font-weight: bold; color: #67C23A;">{{ activeRate }}%</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="font-size: 12px; color: #606266;">试用期占比</span>
              <span style="font-size: 12px; font-weight: bold; color: #E6A23C;">{{ probationRate }}%</span>
            </div>
          </div>
        </div>
      </el-col>

      <!-- 右侧员工列表 -->
      <el-col :span="20">
        <div class="content-panel">
          <!-- 操作栏 -->
          <div class="toolbar">
            <div class="toolbar-left">
              <el-button type="primary" size="small" icon="el-icon-plus" @click="handleCreate">新增</el-button>
              <el-dropdown size="small">
                <el-button size="small">
                  导出 <i class="el-icon-arrow-down el-icon--right"></i>
                </el-button>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item @click.native="handleExport">导出员工</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
              <el-button type="danger" size="small" icon="el-icon-delete" @click="handleBatchDelete" :disabled="selectedIds.length === 0">删除</el-button>
            </div>
          </div>

          <!-- 表格 -->
          <el-table
            :data="employeeList"
            v-loading="loading"
            @selection-change="handleSelectionChange"
            style="width: 100%"
          >
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column prop="employeeNo" label="员工编号" width="120" />
            <el-table-column prop="name" label="姓名" width="150">
              <template slot-scope="scope">
                <div class="employee-name">
                  <el-avatar :size="32" :src="scope.row.avatar" style="margin-right: 10px;"></el-avatar>
                  <span>{{ scope.row.name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="gender" label="性别" width="80" align="center">
              <template slot-scope="scope">
                {{ scope.row.gender === 1 ? '男' : (scope.row.gender === 2 ? '女' : '未知') }}
              </template>
            </el-table-column>
            <el-table-column prop="phone" label="手机号" width="130" />
            <el-table-column prop="email" label="邮箱" width="200" />
            <el-table-column prop="departmentName" label="部门" width="150" />
            <el-table-column prop="companyName" label="公司" width="200" />
            <el-table-column prop="positionName" label="职位" width="150" />
            <el-table-column prop="gradeName" label="职级" width="120" />
            <el-table-column prop="entryDate" label="入职日期" width="120" />
            <el-table-column prop="status" label="员工状态" width="100" align="center">
              <template slot-scope="scope">
                <el-tag :type="getStatusType(scope.row.status)">
                  {{ getStatusName(scope.row.status) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" size="small" icon="el-icon-delete" @click="handleDelete(scope.row)" style="color: #F56C6C;">删除</el-button>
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
            >
            </el-pagination>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 创建员工对话框 -->
    <el-dialog
      title="创建员工"
      :visible.sync="showCreateDialog"
      width="800px"
      :close-on-click-modal="false"
      @closed="handleCreateDialogClosed"
    >
      <el-form
        ref="createForm"
        :model="createForm"
        :rules="createRules"
        label-width="120px"
      >
        <el-divider content-position="left">基本信息</el-divider>
        
        <el-row>
          <el-col :span="12">
            <el-form-item label="员工编号" prop="employeeNo">
              <el-input v-model="createForm.employeeNo" placeholder="请输入员工编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="createForm.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="性别" prop="gender">
              <el-select v-model="createForm.gender" placeholder="请选择性别">
                <el-option label="男" :value="1" />
                <el-option label="女" :value="2" />
                <el-option label="未知" :value="0" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期" prop="birthDate">
              <el-date-picker
                v-model="createForm.birthDate"
                type="date"
                placeholder="选择出生日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="身份证号" prop="idNumber">
              <el-input v-model="createForm.idNumber" placeholder="请输入身份证号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="createForm.phone" placeholder="请输入手机号" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="createForm.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入职日期" prop="entryDate">
              <el-date-picker
                v-model="createForm.entryDate"
                type="date"
                placeholder="选择入职日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">工作信息</el-divider>

        <el-row>
          <el-col :span="12">
            <el-form-item label="公司" prop="companyId">
              <el-select v-model="createForm.companyId" placeholder="请选择公司" @change="handleCompanyChange">
                <el-option
                  v-for="company in companyOptions"
                  :key="company.id"
                  :label="company.name"
                  :value="company.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="部门" prop="departmentId">
              <el-select 
                v-model="createForm.departmentId" 
                placeholder="请先选择公司" 
                :disabled="!createForm.companyId"
                @change="handleDepartmentChange"
              >
                <el-option
                  v-for="dept in departmentOptions"
                  :key="dept.id"
                  :label="dept.name"
                  :value="dept.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="职级" prop="gradeId">
              <el-select v-model="createForm.gradeId" placeholder="请选择职级">
                <el-option
                  v-for="grade in gradeOptions"
                  :key="grade.id"
                  :label="grade.name"
                  :value="grade.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="岗位" prop="postId">
              <el-select v-model="createForm.postId" placeholder="请选择岗位">
                <el-option
                  v-for="post in postOptions"
                  :key="post.id"
                  :label="post.name"
                  :value="post.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="工作地点" prop="workLocation">
              <el-input v-model="createForm.workLocation" placeholder="请输入工作地点" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">教育信息</el-divider>

        <el-row>
          <el-col :span="12">
            <el-form-item label="学历" prop="education">
              <el-select v-model="createForm.education" placeholder="请选择学历">
                <el-option label="高中及以下" value="高中" />
                <el-option label="大专" value="大专" />
                <el-option label="本科" value="本科" />
                <el-option label="硕士" value="硕士" />
                <el-option label="博士" value="博士" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="showCreateDialog = false">取 消</el-button>
        <el-button type="primary" @click="handleCreateSubmit" :loading="submitLoading">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getEmployeePage,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  batchDeleteEmployee,
  getStatusStatistics,
  exportEmployeeExcel
} from '@/api/employee'
import { getDepartmentList, getAllDepartments, getCompanyDepartmentTree } from '@/api/department'
import { getCompanyList, getDepartmentListByCompany } from '@/api/company'
import { getToken } from '@/utils/cookies'
import request from '@/utils/request'

export default {
  name: 'Employee',
  data() {
    return {
      departmentTree: [],
      departmentProps: {
        children: 'children',
        label: 'name',
        value: 'id'
      },
      // 组织机构树相关
      orgTreeData: [],
      orgTreeProps: {
        children: 'children',
        label: 'name',
        value: 'id'
      },
      selectedOrg: '',
      employeeList: [],
      loading: false,
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      searchName: '',
      activeDepartment: '',
      activeStatus: '',
      // 筛选表单
      searchForm: {
        companyId: null,
        departmentId: null
      },
      companyList: [],
      departmentList: [],
      filteredDepartmentList: [],
      statusStats: {
        all: 0,
        active: 0,      // 在职
        probation: 0,   // 试用期
        resigned: 0     // 离职
      },
      // 创建员工相关
      showCreateDialog: false,
      submitLoading: false,
      createForm: {},
      createRules: {
        employeeNo: [
          { required: true, message: '请输入员工编号', trigger: 'blur' }
        ],
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '请输入手机号', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
        ],
        idNumber: [
          { required: true, message: '请输入身份证号', trigger: 'blur' },
          { pattern: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/, message: '身份证号格式不正确', trigger: 'blur' }
        ],
        departmentId: [
          { required: true, message: '请选择部门', trigger: 'change' }
        ],
        companyId: [
          { required: true, message: '请选择公司', trigger: 'change' }
        ],
        entryDate: [
          { required: true, message: '请选择入职日期', trigger: 'change' }
        ]
      },
      departmentOptions: [],
      companyOptions: [],
      positionOptions: [],
      gradeOptions: [],
      postOptions: []
    }
  },
  computed: {
    // 在职率
    activeRate() {
      if (this.statusStats.all === 0) return 0
      return ((this.statusStats.active / this.statusStats.all) * 100).toFixed(1)
    },
    // 试用期占比
    probationRate() {
      if (this.statusStats.all === 0) return 0
      return ((this.statusStats.probation / this.statusStats.all) * 100).toFixed(1)
    }
  },
  mounted() {
    this.loadOrgTree()
    this.loadStatusStatistics()
    this.loadCompanyList()
    this.loadDepartmentList()
    this.loadEmployeeList()
  },
  methods: {
    async loadOrgTree() {
      try {
        const res = await getCompanyDepartmentTree()
        console.log('后端返回的组织树数据:', res.data)
        
        // 直接使用后端返回的树形数据
        this.orgTreeData = res.data || []
        
        console.log('组织机构树:', this.orgTreeData)
        
        // 加载员工列表以统计各部门人数
        this.loadEmployeeCountForTree()
      } catch (error) {
        console.error('加载组织机构树失败:', error)
        this.$message.error('加载组织机构树失败')
      }
    },

    handleOrgNodeClick(node) {
      console.log('点击的节点:', node)
      
      // 根据节点类型设置筛选条件
      if (node.type === 'COMPANY') {
        // 点击的是公司，不筛选具体部门，显示该公司下所有员工
        console.log('选中的公司:', node.name)
        this.activeDepartment = ''
        // 同步更新右侧筛选框
        this.searchForm.companyId = node.id
        this.searchForm.departmentId = null
        // 过滤部门列表
        this.filteredDepartmentList = this.departmentList.filter(
          dept => dept.companyid === node.id
        )
      } else if (node.type === 'DEPARTMENT') {
        // 点击的是部门，筛选该部门
        console.log('选中的部门:', node.name)
        this.activeDepartment = node.id
        // 同步更新右侧筛选框
        const dept = this.departmentList.find(d => d.id === node.id)
        if (dept) {
          this.searchForm.companyId = dept.companyid
          this.searchForm.departmentId = node.id
        }
      }
      
      this.pagination.pageNum = 1
      this.loadEmployeeList()
    },

    handleNodeExpand(data) {
      console.log('展开节点:', data.name)
    },

    // 加载员工列表以统计各部门人数
    async loadEmployeeCountForTree() {
      try {
        // 获取所有在职员工（包括试用期）
        const params = {
          pageNum: 1,
          pageSize: 1000, // 假设最多 1000 人，根据实际情况调整
          status: null // 不过滤状态，获取所有员工
        }
        const res = await getEmployeePage(params)
        
        // 按部门统计人数
        const departmentCountMap = {}
        res.data.list.forEach(emp => {
          const deptId = emp.departmentId
          if (deptId) {
            departmentCountMap[deptId] = (departmentCountMap[deptId] || 0) + 1
          }
        })
        
        console.log('各部门人数统计:', departmentCountMap)
        
        // 更新树形数据中的人数
        this.updateTreeCount(departmentCountMap)
      } catch (error) {
        console.error('加载员工人数统计失败:', error)
      }
    },

    // 递归更新树形数据中的人数
    updateTreeCount(countMap) {
      if (!this.orgTreeData || !Array.isArray(this.orgTreeData)) return
      
      this.orgTreeData.forEach(company => {
        if (company.children && Array.isArray(company.children)) {
          company.children.forEach(dept => {
            const count = countMap[dept.id] || 0
            dept.count = count
          })
        }
      })
      
      // 强制更新视图
      this.orgTreeData = [...this.orgTreeData]
    },

    async loadStatusStatistics() {
      try {
        // 调用后端接口获取状态统计
        const res = await getStatusStatistics()
        if (res.data) {
          this.statusStats = {
            all: res.data.all || 0,
            active: res.data.active || 0,      // 在职 (status=1)
            probation: res.data.probation || 0, // 试用期 (status=2)
            resigned: res.data.resigned || 0    // 离职 (status=0)
          }
        }
      } catch (error) {
        console.error('加载状态统计失败', error)
        // 如果接口失败，使用默认值
        this.statusStats = {
          all: 0,
          active: 0,
          probation: 0,
          resigned: 0
        }
      }
    },

    async loadEmployeeList() {
      this.loading = true
      try {
        const params = {
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          departmentId: this.searchForm.departmentId || this.activeDepartment || null,
          status: this.activeStatus !== '' ? parseInt(this.activeStatus) : null,
          name: this.searchName
        }
        const res = await getEmployeePage(params)
        this.employeeList = res.data.list
        this.pagination.total = res.data.total
      } catch (error) {
        this.$message.error('加载员工列表失败')
      } finally {
        this.loading = false
      }
    },

    // 加载公司列表
    async loadCompanyList() {
      try {
        const { getCompanyList } = await import('@/api/company')
        const res = await getCompanyList()
        this.companyList = res.data || []
      } catch (error) {
        console.error('加载公司列表失败', error)
      }
    },

    // 加载部门列表
    async loadDepartmentList() {
      try {
        const { getDepartmentList } = await import('@/api/department')
        const res = await getDepartmentList()
        this.departmentList = res.data || []
        // 初始化时显示所有部门
        this.filteredDepartmentList = this.departmentList
      } catch (error) {
        console.error('加载部门列表失败', error)
      }
    },

    // 筛选区域 - 公司选择改变时触发
    handleFilterCompanyChange(companyId) {
      // 清空部门筛选条件
      this.searchForm.departmentId = null
      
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

    handleStatusSelect(status) {
      this.activeStatus = status
      this.pagination.pageNum = 1
      this.loadEmployeeList()
    },

    handleSearch() {
      this.pagination.pageNum = 1
      this.loadEmployeeList()
    },

    // 重置筛选条件
    handleReset() {
      this.searchForm = {
        companyId: null,
        departmentId: null
      }
      this.searchName = ''
      this.activeDepartment = ''
      // 重置部门列表为所有部门
      this.filteredDepartmentList = this.departmentList
      this.pagination.pageNum = 1
      this.loadEmployeeList()
    },

    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    handleCreate() {
      // 打开创建员工对话框
      this.showCreateDialog = true
      this.createForm = {
        employeeNo: '',
        name: '',
        gender: 1,
        birthDate: '',
        idNumber: '',
        phone: '',
        email: '',
        avatar: '',
        departmentId: null,
        departmentName: '',
        companyId: null,
        companyName: '',
        positionId: null,
        positionName: '',
        gradeId: null,
        gradeName: '',
        postId: null,
        postName: '',
        entryDate: '',
        workLocation: '',
        education: '',
        major: '',
        graduatedSchool: '',
        graduationDate: '',
        emergencyContact: '',
        emergencyPhone: '',
        status: 1
      }
      // 加载下拉框数据
      this.loadCompanyOptions()
      this.loadPositionOptions()
      this.loadGradeOptions()
      this.loadPostOptions()
    },

    handleCreateDialogClosed() {
      // 关闭对话框时重置表单
      this.$refs.createForm && this.$refs.createForm.resetFields()
    },

    handleDepartmentChange(value) {
      // 根据选中的部门设置部门名称
      const dept = this.departmentOptions.find(d => d.id === value)
      if (dept) {
        this.createForm.departmentName = dept.name
      }
    },

    async handleCreateSubmit() {
      // 验证表单
      await this.$refs.createForm.validate(async (valid) => {
        if (!valid) return

        this.submitLoading = true
        try {
          await createEmployee(this.createForm)
          this.$message.success('创建成功')
          this.showCreateDialog = false
          this.loadEmployeeList()
        } catch (error) {
          this.$message.error(error.message || '创建失败')
        } finally {
          this.submitLoading = false
        }
      })
    },

    handleEdit(row) {
      // 跳转到编辑页面（复用详情页面，传入编辑模式标识）
      this.$router.push(`/employee/detail/${row.id}?mode=edit`)
    },

    handleViewDetail(row) {
      // 跳转到详情页面
      this.$router.push(`/employee/detail/${row.id}`)
    },

    handleCompleteProfile(row) {
      this.$message.info('完善资料功能待开发')
    },

    handleTransfer(row) {
      this.$message.info('转正功能待开发')
    },

    handleMove(row) {
      this.$message.info('调动功能待开发')
    },

    handleResign(row) {
      this.$confirm('确认该员工离职吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('离职操作成功')
      }).catch(() => {})
    },

    handleDelete(row) {
      this.$confirm('确认删除该员工吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteEmployee(row.id)
          this.$message.success('删除成功')
          this.loadEmployeeList()
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    handleBatchDelete() {
      this.$confirm(`确认删除选中的 ${this.selectedIds.length} 条记录吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await batchDeleteEmployee(this.selectedIds)
          this.$message.success('批量删除成功')
          this.selectedIds = []
          this.loadEmployeeList()
        } catch (error) {
          this.$message.error('批量删除失败')
        }
      }).catch(() => {})
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadEmployeeList()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadEmployeeList()
    },

    getStatusType(status) {
      const types = {
        0: 'info',      // 离职
        1: 'success',   // 在职
        2: 'warning'    // 试用期
      }
      return types[status] || 'info'
    },

    getStatusName(status) {
      const names = {
        0: '离职',
        1: '在职',
        2: '试用期'
      }
      return names[status] || '未知'
    },

    // 加载部门下拉框数据
    async loadDepartmentOptions() {
      try {
        console.log('开始加载部门下拉框数据...')
        // 使用 getAllDepartments 接口获取所有部门
        const res = await getAllDepartments()
        console.log('部门接口返回数据:', res)
        if (res.data && res.data.length > 0) {
          // 去重：根据部门 ID 去重
          const uniqueMap = new Map()
          res.data.forEach(dept => {
            uniqueMap.set(dept.id, dept)
          })
          // 转换为数组并按名称排序
          this.departmentOptions = Array.from(uniqueMap.values()).sort((a, b) => {
            return a.name.localeCompare(b.name, 'zh-CN')
          })
          console.log('部门列表加载成功，去重后数量:', this.departmentOptions.length)
        } else {
          console.warn('部门列表为空，res.data:', res.data)
          this.departmentOptions = []
        }
      } catch (error) {
        console.error('加载部门数据失败，错误:', error)
        this.departmentOptions = []
      }
    },

    // 加载公司下拉框数据
    async loadCompanyOptions() {
      try {
        console.log('开始加载公司下拉框数据...')
        const res = await getCompanyList()
        console.log('公司接口返回数据:', res)
        if (res.data && res.data.length > 0) {
          this.companyOptions = res.data
          console.log('公司列表加载成功，数量:', res.data.length)
        } else {
          console.warn('公司列表为空，res.data:', res.data)
          this.companyOptions = []
        }
      } catch (error) {
        console.error('加载公司数据失败，错误:', error)
        this.companyOptions = []
      }
    },

    // 根据公司 ID 加载部门列表
    async loadDepartmentByCompanyId(companyId) {
      try {
        console.log('开始加载公司下的部门列表，companyId:', companyId)
        const res = await getDepartmentListByCompany(companyId)
        console.log('部门接口返回数据:', res)
        if (res.data && res.data.length > 0) {
          // 去重并排序
          const uniqueMap = new Map()
          res.data.forEach(dept => {
            uniqueMap.set(dept.id, dept)
          })
          this.departmentOptions = Array.from(uniqueMap.values()).sort((a, b) => {
            return a.name.localeCompare(b.name, 'zh-CN')
          })
          console.log('部门列表加载成功，数量:', this.departmentOptions.length)
        } else {
          console.warn('该公司下没有部门')
          this.departmentOptions = []
        }
      } catch (error) {
        console.error('加载部门数据失败，错误:', error)
        this.departmentOptions = []
      }
    },

    // 加载职位下拉框数据（需要添加对应的 API）
    async loadPositionOptions() {
      try {
        // TODO: 如果有职位管理模块，调用对应的 API
        // const res = await getPositionList()
        // this.positionOptions = res.data || []
        this.positionOptions = []
      } catch (error) {
        console.error('加载职位数据失败', error)
      }
    },

    // 加载职级下拉框数据
    async loadGradeOptions() {
      try {
        const res = await request({
          url: '/admin/grade/all',
          method: 'get'
        })
        this.gradeOptions = res.data || []
      } catch (error) {
        console.error('加载职级数据失败', error)
        this.gradeOptions = []
      }
    },

    // 加载岗位下拉框数据
    async loadPostOptions() {
      try {
        const res = await request({
          url: '/admin/post/all',
          method: 'get'
        })
        this.postOptions = res.data || []
      } catch (error) {
        console.error('加载岗位数据失败', error)
        this.postOptions = []
      }
    },

    // 导出员工档案
    async handleExport() {
      try {
        // 检查 token
        const token = getToken()
        if (!token) {
          this.$message.error('未登录，请先登录')
          return
        }
        const exportLoading = this.$loading({
          lock: true,
          text: '正在导出 Excel...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        // 构建筛选条件（不需要传递 token，exportEmployeeExcel 会自动从 Cookies 获取）
        const params = {}
        // 部门筛选
        if (this.activeDepartment) {
          params.departmentId = this.activeDepartment
        }
        // 状态筛选
        if (this.activeStatus !== '') {
          params.status = this.activeStatus === '' ? null : (this.activeStatus === 'all' ? null : parseInt(this.activeStatus))
        }
        // 姓名搜索
        if (this.searchName) {
          params.name = this.searchName
        }
        // 调用导出接口（使用 iframe 下载）
        await exportEmployeeExcel(params)
        this.$message.success('导出成功')
        // 关闭加载动画
        setTimeout(() => {
          exportLoading.close()
        }, 2000)
      } catch (error) {
        console.error('导出失败:', error)
        this.$message.error('导出失败')
        if (typeof exportLoading !== 'undefined') {
          exportLoading.close()
        }
      }
    },
  }
}
</script>

<style lang="scss" scoped>
.employee-container {
  padding: 20px;
  background: #f0f2f5;
  min-height: calc(100vh - 84px);
}

.department-panel,
.status-panel {
  background: #fff;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);

  .panel-header {
    margin-bottom: 15px;

    .panel-title {
      font-size: 16px;
      font-weight: bold;
      color: #303133;
    }
  }
}

// 组织机构树样式
.department-panel {
  .el-tree {
    .el-tree-node__content {
      height: auto;
      padding: 8px 0;
    }
    
    .el-tree-node__label {
      font-size: 14px;
      color: #606266;
    }
    
    .el-tree-node.is-current > .el-tree-node__content {
      background-color: #ecf5ff;
      color: #409EFF;
      font-weight: bold;
    }
    
    .el-tree-node__content:hover {
      background-color: #f5f7fa;
    }
  }
  
  .custom-tree-node {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    padding-right: 8px;
  }
}

.content-panel {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  .toolbar-left,
  .toolbar-right {
    display: flex;
    gap: 10px;
  }
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.employee-name {
  display: flex;
  align-items: center;
}

.status-menu {
  .el-menu-item {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .status-count {
      margin-left: 10px;
    }
  }
}
</style>
