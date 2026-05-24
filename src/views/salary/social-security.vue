<template>
  <div class="social-security-container">
    <!-- 头部 -->
    <div class="page-header">
      <div class="header-left">
        <h2 class="page-title">社保公积金</h2>
        <p class="page-subtitle">员工社保公积金管理</p>
      </div>
      <div class="header-right">
        <el-date-picker
          v-model="yearMonth"
          type="month"
          placeholder="选择年月"
          value-format="yyyy-MM"
          style="width: 200px; margin-right: 15px;"
          @change="handleSearch"
        />
        <el-button type="primary" size="medium" icon="el-icon-plus" @click="handleAdd">新增</el-button>
        <el-button type="success" size="medium" icon="el-icon-download" @click="handleExport">导出</el-button>
      </div>
    </div>

    <!-- 筛选区 -->
    <div class="filter-bar">
      <el-select
        v-model="companyFilter"
        placeholder="所有公司"
        size="small"
        style="width: 150px; margin-right: 15px;"
        @change="handleCompanyChange"
      >
        <el-option label="所有公司" value="" />
        <el-option
          v-for="company in companyList"
          :key="company.id"
          :label="company.name"
          :value="company.id"
        />
      </el-select>
      <el-select
        v-model="departmentFilter"
        placeholder="所有部门"
        size="small"
        style="width: 150px; margin-right: 15px;"
        :disabled="!companyFilter"
        @change="handleSearch"
      >
        <el-option label="所有部门" value="" />
        <el-option
          v-for="dept in deptList"
          :key="dept.id"
          :label="dept.name"
          :value="dept.id"
        />
      </el-select>
      <el-input
        v-model="usernameFilter"
        placeholder="搜索员工姓名"
        size="small"
        style="width: 200px; margin-right: 15px;"
        clearable
        @keyup.enter.native="handleSearch"
      />
      <el-button type="primary" size="small" icon="el-icon-search" @click="handleSearch">查询</el-button>
      <el-button size="small" icon="el-icon-refresh" @click="resetQuery">重置</el-button>
    </div>

    <!-- 表格 -->
    <el-table
      :data="socialSecurityList"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      style="width: 100%; margin-top: 20px;"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column prop="companyName" label="公司" width="120" />
      <el-table-column prop="username" label="员工姓名" width="120" />
      <el-table-column prop="deptName" label="部门" width="120" />
      <el-table-column prop="yearMonth" label="年月" width="100" />
      
      <!-- 社保部分 -->
      <el-table-column label="养老保险" width="150" align="right">
        <template slot-scope="scope">
          <div>个：¥{{ formatMoney(scope.row.endowmentInsurancePersonal) }}</div>
          <div>公：¥{{ formatMoney(scope.row.endowmentInsuranceCompany) }}</div>
        </template>
      </el-table-column>
      
      <el-table-column label="医疗保险" width="150" align="right">
        <template slot-scope="scope">
          <div>个：¥{{ formatMoney(scope.row.medicalInsurancePersonal) }}</div>
          <div>公：¥{{ formatMoney(scope.row.medicalInsuranceCompany) }}</div>
        </template>
      </el-table-column>
      
      <el-table-column label="失业保险" width="150" align="right">
        <template slot-scope="scope">
          <div>个：¥{{ formatMoney(scope.row.unemploymentInsurancePersonal) }}</div>
          <div>公：¥{{ formatMoney(scope.row.unemploymentInsuranceCompany) }}</div>
        </template>
      </el-table-column>
      
      <el-table-column label="工伤/生育" width="150" align="right">
        <template slot-scope="scope">
          <div>工伤：¥{{ formatMoney(scope.row.workInjuryInsuranceCompany) }}</div>
          <div>生育：¥{{ formatMoney(scope.row.maternityInsuranceCompany) }}</div>
        </template>
      </el-table-column>
      
      <!-- 公积金部分 -->
      <el-table-column label="住房公积金" width="150" align="right">
        <template slot-scope="scope">
          <div>个：¥{{ formatMoney(scope.row.housingFundPersonal) }}</div>
          <div>公：¥{{ formatMoney(scope.row.housingFundCompany) }}</div>
        </template>
      </el-table-column>
      
      <el-table-column label="合计" width="150" align="right">
        <template slot-scope="scope">
          <div>个人：¥{{ formatMoney(scope.row.totalPersonal) }}</div>
          <div>公司：¥{{ formatMoney(scope.row.totalCompany) }}</div>
        </template>
      </el-table-column>
      
      <el-table-column prop="paymentLocation" label="缴纳地" width="120" />
      
      <el-table-column label="状态" width="100" align="center">
        <template slot-scope="scope">
          <el-tag :type="getStatusType(scope.row.status)" size="small">
            {{ scope.row.statusText }}
          </el-tag>
        </template>
      </el-table-column>
      
      <el-table-column label="操作" width="180" fixed="right">
        <template slot-scope="scope">
          <el-button type="text" size="small" icon="el-icon-edit" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="text" size="small" icon="el-icon-view" @click="handleView(scope.row)">详情</el-button>
          <el-button type="text" size="small" class="delete-btn" @click="handleDelete(scope.row)">删除</el-button>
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
      <span class="pagination-total">共 {{ pagination.total }} 条</span>
    </div>

    <!-- 新增/编辑对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="900px"
      @close="handleDialogClose"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="140px">
        <!-- 模板选择器 -->
        <el-divider content-position="left">快速选择模板</el-divider>
        <el-row>
          <el-col :span="24">
            <el-form-item label="选择模板">
              <el-select 
                v-model="selectedTemplateId" 
                placeholder="请选择社保比例模板" 
                style="width: 100%;"
                @change="handleTemplateSelect"
              >
                <el-option
                  v-for="template in templateList"
                  :key="template.id"
                  :label="template.name + ' - ' + template.paymentLocation"
                  :value="template.id"
                >
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span>{{ template.name }}</span>
                    <span style="color: #8492a6; font-size: 13px;">{{ template.paymentLocation }}</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="员工编号" prop="userId">
              <el-input v-model="form.userId" placeholder="请输入员工编号" @blur="handleUserIdBlur" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年月" prop="yearMonth">
              <el-date-picker
                v-model="form.yearMonth"
                type="month"
                placeholder="选择年月"
                value-format="yyyy-MM"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="员工姓名" prop="username">
              <el-input v-model="form.name" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="部门" prop="deptName">
              <el-input v-model="form.deptName" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="公司" prop="companyName">
              <el-input v-model="form.companyName" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">其他信息</el-divider>
        
        <el-row>
          <el-col :span="12">

            <el-form-item label="缴纳地" prop="paymentLocation">
              <el-input v-model="form.paymentLocation" placeholder="请输入缴纳地" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%;">
                <el-option label="未缴纳" :value="0" />
                <el-option label="已缴纳" :value="1" />
                <el-option label="断缴" :value="2" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="请输入备注" />
            </el-form-item>
          </el-col>
        </el-row>

        <!-- 职级最低工资计算部分 -->
        <el-divider content-position="left">职级最低工资计算</el-divider>
        <el-row>
          <el-col :span="12">
            <el-form-item label="选择职级">
              <el-select 
                v-model="selectedGradeId" 
                placeholder="请选择职级" 
                style="width: 100%;"
                @change="handleGradeSelect"
              >
                <el-option
                  v-for="grade in gradeList"
                  :key="grade.id"
                  :label="grade.name + ' - ' + grade.code"
                  :value="grade.id"
                >
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span>{{ grade.name }} ({{ grade.code }})</span>
                    <span style="color: #8492a6; font-size: 13px;">最低工资：￥{{ grade.minSalary || 0 }}</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最低工资">
              <el-input 
                v-model="gradeMinSalary" 
                placeholder="自动带入职级最低工资" 
                disabled
                style="width: 100%;"
              >
                <template slot="append">元</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-table :data="calculationResult" border size="small" style="width: 100%;">
              <el-table-column prop="item" label="项目" width="120" />
              <el-table-column label="个人缴纳" width="150">
                <template slot-scope="scope">
                  ￥{{ scope.row.personal.toFixed(2) }}
                </template>
              </el-table-column>
              <el-table-column label="公司缴纳" width="150">
                <template slot-scope="scope">
                  ￥{{ scope.row.company.toFixed(2) }}
                </template>
              </el-table-column>
              <el-table-column prop="total" label="合计" width="150">
                <template slot-scope="scope">
                  ￥{{ scope.row.total.toFixed(2) }}
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitLoading">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getSocialSecurityPage,
  saveOrUpdateSocialSecurity,
  deleteSocialSecurity,
  calculateSocialSecurity,
  exportSocialSecurityExcel
} from '@/api/social-security'
import { getDepartmentTree, getCompanyList, getDepartmentListByCompany } from '@/api/department'
import { getActiveTemplates } from '@/api/social-security-rate-template'
import { getAllGrades } from '@/api/grade'
import { getEmployeeByUserId } from '@/api/employee'

export default {
  name: 'SocialSecurity',
  data() {
    return {
      yearMonth: new Date().toISOString().slice(0, 7),
      companyFilter: '',
      departmentFilter: '',
      usernameFilter: '',
      companyList: [],
      departmentTree: [], // 完整的部门树
      deptList: [], // 当前筛选后的部门列表
      socialSecurityList: [],
      loading: false,
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      dialogVisible: false,
      dialogTitle: '',
      submitLoading: false,
      form: {
        id: null,
        userId: null,
        name: '',  // 使用 name 字段
        deptId: null,  // ✅ 添加部门 ID 字段
        deptName: '',
        companyId: null,  // ✅ 添加公司 ID 字段
        companyName: '',  // ✅ 添加公司名称字段
        yearMonth: '',
        socialSecurityBase: null,
        housingFundBase: null,
        paymentLocation: '',
        status: 1,
        remark: ''
      },
      // 缴纳比例（用于计算）
      endowmentInsurancePersonalRate: 8,
      endowmentInsuranceCompanyRate: 16,
      medicalInsurancePersonalRate: 2,
      medicalInsuranceCompanyRate: 4,
      unemploymentInsurancePersonalRate: 0.5,
      unemploymentInsuranceCompanyRate: 1,
      workInjuryInsuranceCompanyRate: 0,
      maternityInsuranceCompanyRate: 2,
      housingFundPersonalRate: 12,
      housingFundCompanyRate: 12,
      // 模板列表
      templateList: [],
      selectedTemplateId: null,
      // 职级相关
      gradeList: [],
      selectedGradeId: null,
      gradeMinSalary: 0,
      calculationResult: [],
      rules: {
        userId: [{ required: true, message: '请输入员工编号', trigger: 'blur' }],
        name: [{ required: true, message: '请输入员工姓名', trigger: 'blur' }],
        deptName: [{ required: true, message: '请输入部门', trigger: 'blur' }],
        yearMonth: [{ required: true, message: '请选择年月', trigger: 'change' }]
      }
    }
  },
  mounted() {
    this.loadCompanyList()
    this.loadDepartmentList()
    this.loadSocialSecurityList()
    this.loadTemplateList()
    this.loadGradeList()
  },
  methods: {
    // 加载公司列表
    async loadCompanyList() {
      try {
        const { data } = await getCompanyList()
        this.companyList = data || []
        console.log('公司列表:', this.companyList)
      } catch (error) {
        console.error('加载公司列表失败:', error)
      }
    },
    
    async loadDepartmentList() {
      try {
        const { data } = await getDepartmentTree()
        this.departmentTree = data || []
        this.deptList = this.flattenDepartmentTree(data)
        console.log('部门树:', this.departmentTree)
        console.log('扁平化部门列表:', this.deptList)
      } catch (error) {
        console.error('加载部门列表失败:', error)
      }
    },
    
    // 加载模板列表
    async loadTemplateList() {
      try {
        const res = await getActiveTemplates()
        if (res.code === '0' || res.code === 0 || res.code === 1) {
          this.templateList = res.data || []
        }
      } catch (error) {
        console.error('加载模板列表失败:', error)
      }
    },
    
    // 加载职级列表
    async loadGradeList() {
      try {
        const res = await getAllGrades()
        if (res.code === '0' || res.code === 0 || res.code === 1) {
          this.gradeList = res.data || []
          console.log('加载职级列表成功:', this.gradeList)
        }
      } catch (error) {
        console.error('加载职级列表失败:', error)
      }
    },
    
    flattenDepartmentTree(tree) {
      let result = []
      if (!tree) return result
      
      tree.forEach(dept => {
        result.push({
          id: dept.id,
          name: dept.name
        })
        if (dept.children && dept.children.length > 0) {
          result = result.concat(this.flattenDepartmentTree(dept.children))
        }
      })
      return result
    },
    
    // 根据选择的公司加载部门列表
    async loadDepartmentByCompany(companyId) {
      if (!companyId) {
        // 如果没有选择公司，显示所有部门
        this.deptList = this.flattenDepartmentTree(this.departmentTree)
        return
      }
      
      try {
        // 调用后端接口查询该公司下的部门列表
        const { data } = await getDepartmentListByCompany(companyId)
        this.deptList = data || []
        console.log(`公司 ${companyId} 的部门:`, this.deptList)
      } catch (error) {
        console.error('加载部门列表失败:', error)
        this.deptList = []
      }
    },

    async loadSocialSecurityList() {
      this.loading = true
      try {
        console.log('社保公积金请求参数:', {
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          yearMonth: this.yearMonth,
          companyId: this.companyFilter || undefined,
          deptId: this.departmentFilter || undefined,
          username: this.usernameFilter || undefined
        })
        
        const res = await getSocialSecurityPage({
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          yearMonth: this.yearMonth,
          companyId: this.companyFilter || undefined,
          deptId: this.departmentFilter || undefined,
          username: this.usernameFilter || undefined
        })
        
        console.log('社保公积金响应:', res)
        
        // 响应拦截器已经返回了 response.data，res 就是后端返回的完整对象
        const pageData = res.data || {}
        
        // 调试：打印 pageData 的所有属性
        console.log('pageData 属性:', Object.keys(pageData))
        console.log('pageData 结构:', JSON.stringify(pageData, null, 2))
        
        // 兼容 records 和 list 两种字段名
        this.socialSecurityList = pageData.records || pageData.list || []
        this.pagination.total = pageData.total || 0
        
        console.log('解析后的数据:', {
          list: this.socialSecurityList.length,
          total: this.pagination.total
        })
      } catch (error) {
        console.error('加载社保公积金记录失败:', error)
        this.$message.error('加载失败')
      } finally {
        this.loading = false
      }
    },

    handleSearch() {
      this.pagination.pageNum = 1
      this.loadSocialSecurityList()
    },

    // 公司选择改变时触发
    handleCompanyChange(companyId) {
      console.log('公司选择改变:', companyId)
      // 重置部门筛选
      this.departmentFilter = ''
      // 根据选择的公司加载部门列表
      this.loadDepartmentByCompany(companyId)
      // 执行查询
      this.handleSearch()
    },

    // 重置筛选条件
    resetQuery() {
      console.log('重置筛选条件')
      this.companyFilter = ''
      this.departmentFilter = ''
      this.usernameFilter = ''
      this.deptList = []
      // 重新加载所有部门
      this.loadDepartmentList()
      // 执行查询
      this.handleSearch()
    },

    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadSocialSecurityList()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadSocialSecurityList()
    },

    handleAdd() {
      this.dialogTitle = '新增社保公积金'
      this.form = {
        id: null,
        userId: null,
        name: '',  // 使用 name 字段
        deptId: null,  // ✅ 添加部门 ID 字段
        deptName: '',
        companyId: null,  // ✅ 添加公司 ID 字段
        companyName: '',  // ✅ 添加公司名称字段
        yearMonth: this.yearMonth,
        socialSecurityBase: null,
        housingFundBase: null,
        paymentLocation: '',
        status: 1,
        remark: ''
      }
      this.resetRates()
      this.selectedTemplateId = null // 重置模板选择
      this.selectedGradeId = null // 重置职级选择
      this.gradeMinSalary = 0
      this.calculationResult = []
      this.dialogVisible = true
    },

    handleEdit(row) {
      this.dialogTitle = '编辑社保公积金'
      this.form = { 
        ...row,
        // 注意：后端返回的字段是 name，不是 username
        name: row.name || '',
        deptId: row.deptId || null,  // ✅ 保存部门 ID
        deptName: row.deptName || '',
        companyId: row.companyId || null,  // ✅ 保存公司 ID
        companyName: row.companyName || '',  // ✅ 保存公司名称
        endowmentInsurancePersonalRate: row.endowmentInsurancePersonalRate || 0,
        endowmentInsuranceCompanyRate: row.endowmentInsuranceCompanyRate || 0,
        medicalInsurancePersonalRate: row.medicalInsurancePersonalRate || 0,
        medicalInsuranceCompanyRate: row.medicalInsuranceCompanyRate || 0,
        unemploymentInsurancePersonalRate: row.unemploymentInsurancePersonalRate || 0,
        unemploymentInsuranceCompanyRate: row.unemploymentInsuranceCompanyRate || 0,
        workInjuryInsuranceCompanyRate: row.workInjuryInsuranceCompanyRate || 0,
        maternityInsuranceCompanyRate: row.maternityInsuranceCompanyRate || 0,
        housingFundPersonalRate: row.housingFundPersonalRate || 0,
        housingFundCompanyRate: row.housingFundCompanyRate || 0
      }
      
      // 将比例转换为百分比显示 (从后端返回的小数转换为百分比)
      this.endowmentInsurancePersonalRate = (row.endowmentInsurancePersonalRate || 0) * 100
      this.endowmentInsuranceCompanyRate = (row.endowmentInsuranceCompanyRate || 0) * 100
      this.medicalInsurancePersonalRate = (row.medicalInsurancePersonalRate || 0) * 100
      this.medicalInsuranceCompanyRate = (row.medicalInsuranceCompanyRate || 0) * 100
      this.unemploymentInsurancePersonalRate = (row.unemploymentInsurancePersonalRate || 0) * 100
      this.unemploymentInsuranceCompanyRate = (row.unemploymentInsuranceCompanyRate || 0) * 100
      this.workInjuryInsuranceCompanyRate = (row.workInjuryInsuranceCompanyRate || 0) * 100
      this.maternityInsuranceCompanyRate = (row.maternityInsuranceCompanyRate || 0) * 100
      this.housingFundPersonalRate = (row.housingFundPersonalRate || 0) * 100
      this.housingFundCompanyRate = (row.housingFundCompanyRate || 0) * 100
      
      // 重置职级选择和计算结果
      this.selectedTemplateId = null
      this.selectedGradeId = null
      this.gradeMinSalary = 0
      this.calculationResult = []
      
      this.dialogVisible = true
    },

    // 员工 ID 输入框失焦时查询员工信息
    async handleUserIdBlur() {
      console.log('handleUserIdBlur 触发，userId:', this.form.userId)
      
      if (!this.form.userId) {
        this.form.name = ''
        this.form.deptName = ''
        this.form.companyName = ''
        this.form.companyId = null
        return
      }

      try {
        const res = await getEmployeeByUserId(this.form.userId)
        console.log('getEmployeeByUserId 响应:', res)
        
        if (res.code === 1 && res.data) {
          // 注意：后端返回的字段是 name，不是 username
          this.form.name = res.data.name || ''
          this.form.deptName = res.data.departmentName || ''
          // ✅ 保存部门 ID，用于提交
          this.form.deptId = res.data.departmentId || null
          // ✅ 保存公司信息
          this.form.companyId = res.data.companyId || null
          this.form.companyName = res.data.companyName || ''
          console.log('员工信息填充成功:', this.form.name, this.form.deptName, 'deptId:', this.form.deptId, 'companyName:', this.form.companyName)
          this.$message.success('员工信息加载成功')
        } else {
          console.warn('查询失败，code:', res.code, 'msg:', res.msg)
          this.$message.error(res.msg || '未找到该员工')
          this.form.name = ''
          this.form.deptName = ''
          this.form.companyName = ''
          this.form.companyId = null
        }
      } catch (error) {
        console.error('查询员工信息失败:', error)
        this.$message.error('查询员工信息失败：' + (error.message || '未知错误'))
        this.form.name = ''
        this.form.deptName = ''
        this.form.companyName = ''
        this.form.companyId = null
      }
    },

    handleView(row) {
      this.$alert(`
        <div><strong>公司：</strong>${row.companyName || '-'}</div>
        <div><strong>员工：</strong>${row.username}</div>
        <div><strong>部门：</strong>${row.deptName || '-'}</div>
        <div><strong>年月：</strong>${row.yearMonth}</div>
        <div><strong>社保基数：</strong>¥${row.socialSecurityBase || 0}</div>
        <div><strong>公积金基数：</strong>¥${row.housingFundBase || 0}</div>
        <div><strong>个人缴纳合计：</strong>¥${row.totalPersonal || 0}</div>
        <div><strong>公司缴纳合计：</strong>¥${row.totalCompany || 0}</div>
        <div><strong>缴纳地：</strong>${row.paymentLocation || '-'}</div>
        <div><strong>状态：</strong>${row.statusText}</div>
        <div><strong>备注：</strong>${row.remark || '-'}</div>
      `, '社保公积金详情', {
        dangerouslyUseHTMLString: true,
        confirmButtonText: '关闭'
      })
    },

    handleDelete(row) {
      this.$confirm('确定要删除该社保公积金记录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteSocialSecurity(row.id)
          this.$message.success('删除成功')
          this.loadSocialSecurityList()
        } catch (error) {
          this.$message.error('删除失败')
        }
      })
    },

    async handleSubmit() {
      try {
        await this.$refs.formRef.validate()
        
        this.submitLoading = true
        
        // 先计算社保公积金
        const calculateData = {
          userId: this.form.userId,
          name: this.form.name,  // 添加员工姓名
          deptId: this.form.deptId,  // ✅ 添加部门 ID
          deptName: this.form.deptName,  // 添加部门
          companyId: this.form.companyId,  // ✅ 添加公司 ID
          companyName: this.form.companyName,  // 添加公司名称
          yearMonth: this.form.yearMonth,
          socialSecurityBase: this.form.socialSecurityBase || this.gradeMinSalary || 0,
          housingFundBase: this.form.housingFundBase || this.gradeMinSalary || 0,
          endowmentInsurancePersonalRate: (this.endowmentInsurancePersonalRate !== undefined && this.endowmentInsurancePersonalRate !== 0) 
            ? this.endowmentInsurancePersonalRate / 100 
            : (this.form.endowmentInsurancePersonalRate || 0),
          endowmentInsuranceCompanyRate: (this.endowmentInsuranceCompanyRate !== undefined && this.endowmentInsuranceCompanyRate !== 0) 
            ? this.endowmentInsuranceCompanyRate / 100 
            : (this.form.endowmentInsuranceCompanyRate || 0),
          medicalInsurancePersonalRate: (this.medicalInsurancePersonalRate !== undefined && this.medicalInsurancePersonalRate !== 0) 
            ? this.medicalInsurancePersonalRate / 100 
            : (this.form.medicalInsurancePersonalRate || 0),
          medicalInsuranceCompanyRate: (this.medicalInsuranceCompanyRate !== undefined && this.medicalInsuranceCompanyRate !== 0) 
            ? this.medicalInsuranceCompanyRate / 100 
            : (this.form.medicalInsuranceCompanyRate || 0),
          unemploymentInsurancePersonalRate: (this.unemploymentInsurancePersonalRate !== undefined && this.unemploymentInsurancePersonalRate !== 0) 
            ? this.unemploymentInsurancePersonalRate / 100 
            : (this.form.unemploymentInsurancePersonalRate || 0),
          unemploymentInsuranceCompanyRate: (this.unemploymentInsuranceCompanyRate !== undefined && this.unemploymentInsuranceCompanyRate !== 0) 
            ? this.unemploymentInsuranceCompanyRate / 100 
            : (this.form.unemploymentInsuranceCompanyRate || 0),
          workInjuryInsuranceCompanyRate: (this.workInjuryInsuranceCompanyRate !== undefined && this.workInjuryInsuranceCompanyRate !== 0) 
            ? this.workInjuryInsuranceCompanyRate / 100 
            : (this.form.workInjuryInsuranceCompanyRate || 0),
          maternityInsuranceCompanyRate: (this.maternityInsuranceCompanyRate !== undefined && this.maternityInsuranceCompanyRate !== 0) 
            ? this.maternityInsuranceCompanyRate / 100 
            : (this.form.maternityInsuranceCompanyRate || 0),
          housingFundPersonalRate: (this.housingFundPersonalRate !== undefined && this.housingFundPersonalRate !== 0) 
            ? this.housingFundPersonalRate / 100 
            : (this.form.housingFundPersonalRate || 0),
          housingFundCompanyRate: (this.housingFundCompanyRate !== undefined && this.housingFundCompanyRate !== 0) 
            ? this.housingFundCompanyRate / 100 
            : (this.form.housingFundCompanyRate || 0),
          paymentLocation: this.form.paymentLocation,
          status: this.form.status,
          remark: this.form.remark
        }
        
        console.log('提交数据:', calculateData)
        
        await saveOrUpdateSocialSecurity(calculateData)
        
        this.$message.success('保存成功')
        this.dialogVisible = false
        this.loadSocialSecurityList()
      } catch (error) {
        if (error !== false) {
          console.error('保存失败:', error)
          this.$message.error('保存失败')
        }
      } finally {
        this.submitLoading = false
      }
    },

    handleDialogClose() {
      this.$refs.formRef.resetFields()
    },

    // 选择职级
    handleGradeSelect(gradeId) {
      const grade = this.gradeList.find(g => g.id === gradeId)
      if (grade && grade.minSalary) {
        this.gradeMinSalary = grade.minSalary
        this.$message.success(`已选择职级：${grade.name}，最低工资：￥${grade.minSalary}`)
        
        // 同时更新社保基数和公积金基数
        this.form.socialSecurityBase = grade.minSalary
        this.form.housingFundBase = grade.minSalary
        
        // 重新计算
        this.calculateByGrade()
      }
    },

    // 根据职级最低工资和模板比例计算金额
    calculateByGrade() {
      if (!this.gradeMinSalary || this.gradeMinSalary <= 0) {
        this.calculationResult = []
        return
      }

      const base = parseFloat(this.gradeMinSalary)
      
      // 获取各项比例（转换为小数）
      const rates = {
        endowmentInsurancePersonalRate: (this.endowmentInsurancePersonalRate || 0) / 100,
        endowmentInsuranceCompanyRate: (this.endowmentInsuranceCompanyRate || 0) / 100,
        medicalInsurancePersonalRate: (this.medicalInsurancePersonalRate || 0) / 100,
        medicalInsuranceCompanyRate: (this.medicalInsuranceCompanyRate || 0) / 100,
        unemploymentInsurancePersonalRate: (this.unemploymentInsurancePersonalRate || 0) / 100,
        unemploymentInsuranceCompanyRate: (this.unemploymentInsuranceCompanyRate || 0) / 100,
        workInjuryInsuranceCompanyRate: (this.workInjuryInsuranceCompanyRate || 0) / 100,
        maternityInsuranceCompanyRate: (this.maternityInsuranceCompanyRate || 0) / 100,
        housingFundPersonalRate: (this.housingFundPersonalRate || 0) / 100,
        housingFundCompanyRate: (this.housingFundCompanyRate || 0) / 100
      }

      // 计算各项金额
      const calculations = [
        {
          item: '养老保险',
          personal: base * rates.endowmentInsurancePersonalRate,
          company: base * rates.endowmentInsuranceCompanyRate
        },
        {
          item: '医疗保险',
          personal: base * rates.medicalInsurancePersonalRate,
          company: base * rates.medicalInsuranceCompanyRate
        },
        {
          item: '失业保险',
          personal: base * rates.unemploymentInsurancePersonalRate,
          company: base * rates.unemploymentInsuranceCompanyRate
        },
        {
          item: '工伤保险',
          personal: 0,
          company: base * rates.workInjuryInsuranceCompanyRate
        },
        {
          item: '生育保险',
          personal: 0,
          company: base * rates.maternityInsuranceCompanyRate
        },
        {
          item: '住房公积金',
          personal: base * rates.housingFundPersonalRate,
          company: base * rates.housingFundCompanyRate
        }
      ]

      // 添加合计
      this.calculationResult = calculations.map(calc => ({
        ...calc,
        total: calc.personal + calc.company
      }))

      console.log('根据职级最低工资计算结果:', this.calculationResult)
    },

    handleExport() {
      try {
        const exportLoading = this.$loading({
          lock: true,
          text: '正在导出 Excel...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        
        // 构建筛选条件
        const params = {}
        if (this.yearMonth) {
          params.yearMonth = this.yearMonth
        }
        if (this.departmentFilter) {
          params.deptId = this.departmentFilter
        }
        if (this.usernameFilter) {
          params.username = this.usernameFilter
        }
        
        // 调用导出接口（使用 iframe 下载）
        exportSocialSecurityExcel(params)
        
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

    formatMoney(money) {
      if (!money) return '0.00'
      return parseFloat(money).toFixed(2)
    },

    getStatusType(status) {
      switch (status) {
        case 0: return 'info'
        case 1: return 'success'
        case 2: return 'danger'
        default: return 'info'
      }
    },

    resetRates() {
      this.endowmentInsurancePersonalRate = 8
      this.endowmentInsuranceCompanyRate = 16
      this.medicalInsurancePersonalRate = 2
      this.medicalInsuranceCompanyRate = 4
      this.unemploymentInsurancePersonalRate = 0.5
      this.unemploymentInsuranceCompanyRate = 1
      this.workInjuryInsuranceCompanyRate = 0
      this.maternityInsuranceCompanyRate = 2
      this.housingFundPersonalRate = 12
      this.housingFundCompanyRate = 12
    },
    
    // 选择模板
    handleTemplateSelect(templateId) {
      const template = this.templateList.find(t => t.id === templateId)
      if (template) {
        // 将模板的比例应用到表单（转换为百分比）
        this.endowmentInsurancePersonalRate = (template.endowmentInsurancePersonalRate || 0) * 100
        this.endowmentInsuranceCompanyRate = (template.endowmentInsuranceCompanyRate || 0) * 100
        this.medicalInsurancePersonalRate = (template.medicalInsurancePersonalRate || 0) * 100
        this.medicalInsuranceCompanyRate = (template.medicalInsuranceCompanyRate || 0) * 100
        this.unemploymentInsurancePersonalRate = (template.unemploymentInsurancePersonalRate || 0) * 100
        this.unemploymentInsuranceCompanyRate = (template.unemploymentInsuranceCompanyRate || 0) * 100
        this.workInjuryInsuranceCompanyRate = (template.workInjuryInsuranceCompanyRate || 0) * 100
        this.maternityInsuranceCompanyRate = (template.maternityInsuranceCompanyRate || 0) * 100
        this.housingFundPersonalRate = (template.housingFundPersonalRate || 0) * 100
        this.housingFundCompanyRate = (template.housingFundCompanyRate || 0) * 100
        
        // 同时更新 form 中的小数形式（用于提交时的后备方案）
        this.$set(this.form, 'endowmentInsurancePersonalRate', template.endowmentInsurancePersonalRate || 0)
        this.$set(this.form, 'endowmentInsuranceCompanyRate', template.endowmentInsuranceCompanyRate || 0)
        this.$set(this.form, 'medicalInsurancePersonalRate', template.medicalInsurancePersonalRate || 0)
        this.$set(this.form, 'medicalInsuranceCompanyRate', template.medicalInsuranceCompanyRate || 0)
        this.$set(this.form, 'unemploymentInsurancePersonalRate', template.unemploymentInsurancePersonalRate || 0)
        this.$set(this.form, 'unemploymentInsuranceCompanyRate', template.unemploymentInsuranceCompanyRate || 0)
        this.$set(this.form, 'workInjuryInsuranceCompanyRate', template.workInjuryInsuranceCompanyRate || 0)
        this.$set(this.form, 'maternityInsuranceCompanyRate', template.maternityInsuranceCompanyRate || 0)
        this.$set(this.form, 'housingFundPersonalRate', template.housingFundPersonalRate || 0)
        this.$set(this.form, 'housingFundCompanyRate', template.housingFundCompanyRate || 0)
        
        this.$message.success(`已应用模板：${template.name}`)
        
        // 如果已经选择了职级并设置了最低工资，重新计算
        if (this.gradeMinSalary && this.gradeMinSalary > 0) {
          this.calculateByGrade()
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.social-security-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 84px);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  
  .header-left {
    .page-title {
      font-size: 24px;
      font-weight: bold;
      margin: 0;
    }
    
    .page-subtitle {
      font-size: 14px;
      color: #909399;
      margin: 8px 0 0;
    }
  }
}

.filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .pagination-total {
    font-size: 14px;
    color: #606266;
  }
}

.delete-btn {
  color: #f56c6c;
  
  &:hover {
    color: #f78989;
  }
}
</style>
