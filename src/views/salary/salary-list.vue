<template>
  <div class="salary-container">
    <el-card class="filter-card">
      <el-form :model="queryParams" :inline="true" label-width="80px" size="small">
        <el-form-item label="年月">
          <el-date-picker
            v-model="queryParams.yearMonth"
            type="month"
            placeholder="选择年月"
            value-format="yyyy-MM"
            style="width: 120px"
            @change="handleQuery"
          />
        </el-form-item>

        <el-form-item label="公司">
          <el-select
              v-model="queryParams.companyId"
              placeholder="选择公司"
              clearable
              style="width: 150px"
              @change="handleQuery"
          >
            <el-option
                v-for="company in companyList"
                :key="company.id"
                :label="company.name"
                :value="company.id"
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="部门">
          <el-select
            v-model="queryParams.deptId"
            placeholder="请先选择公司"
            clearable
            style="width: 150px"
            :disabled="!queryParams.companyId"
            @change="handleQuery"
          >
            <el-option
              v-for="dept in deptList"
              :key="dept.id"
              :label="dept.name"
              :value="dept.id"
            />
          </el-select>
        </el-form-item>
        

        
        <el-form-item label="员工姓名">
          <el-input
            v-model="queryParams.username"
            placeholder="请输入员工姓名"
            clearable
            style="width: 150px"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" icon="el-icon-search" @click="handleQuery">查询</el-button>
          <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
          <el-button type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
          <el-button type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 数据表格 -->
    <el-card class="table-card" style="margin-top: 20px;">
      <el-table
        :data="salaryList"
        v-loading="loading"
        @selection-change="handleSelectionChange"
        border
        style="width: 100%"
      >
        <el-table-column type="selection" width="55" align="center" />
        
        <el-table-column label="员工信息" width="200">
          <template slot-scope="scope">
            <div class="employee-info">
              <div>
                <div class="employee-name">{{ scope.row.username }}</div>
                <div class="employee-email">{{ scope.row.email }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        
        <el-table-column prop="deptName" label="部门" width="120" />
        <el-table-column prop="companyName" label="公司" width="150" />
        <el-table-column prop="yearMonth" label="年月" width="100" align="center" />
        
        <el-table-column label="应发工资" width="120" align="right">
          <template slot-scope="scope">
            <span class="money-positive">¥ {{ formatMoney(scope.row.grossSalary) }}</span>
          </template>
        </el-table-column>
        
        <el-table-column label="扣款合计" width="120" align="right">
          <template slot-scope="scope">
            <span class="money-negative">¥ {{ formatMoney(scope.row.totalDeduction) }}</span>
          </template>
        </el-table-column>
        
        <el-table-column label="实发工资" width="120" align="right">
          <template slot-scope="scope">
            <span class="money-highlight">¥ {{ formatMoney(scope.row.netSalary) }}</span>
          </template>
        </el-table-column>
        
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template slot-scope="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="paymentDate" label="发放时间" width="160" align="center">
          <template slot-scope="scope">
            {{ scope.row.paymentDate ? formatDateTime(scope.row.paymentDate) : '-' }}
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="280" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="small"
              icon="el-icon-view"
              @click="handleViewDetail(scope.row)"
            >
              详情
            </el-button>
            <el-button
              type="text"
              size="small"
              icon="el-icon-edit"
              @click="handleEdit(scope.row)"
            >
              编辑
            </el-button>
            <el-button
              type="text"
              size="small"
              icon="el-icon-delete"
              style="color: #F56C6C;"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container" style="margin-top: 20px; text-align: right;">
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
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog
      title="薪资详情"
      :visible.sync="detailDialogVisible"
      width="900px"
      :close-on-click-modal="false"
    >
      <el-descriptions :column="3" border v-if="currentRow">
        <el-descriptions-item label="员工姓名">{{ currentRow.username }}</el-descriptions-item>
        <el-descriptions-item label="部门">{{ currentRow.deptName }}</el-descriptions-item>
        <el-descriptions-item label="公司">{{ currentRow.companyName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="年月">{{ currentRow.yearMonth }}</el-descriptions-item>
        
        <el-descriptions-item label="基本工资">¥ {{ formatMoney(currentRow.baseSalary) }}</el-descriptions-item>
        <el-descriptions-item label="绩效工资">¥ {{ formatMoney(currentRow.performanceSalary) }}</el-descriptions-item>

        <el-descriptions-item label="补贴">¥ {{ formatMoney(currentRow.allowance) }}</el-descriptions-item>
        
        <el-descriptions-item label="应发合计" style="font-weight: bold;">¥ {{ formatMoney(currentRow.grossSalary) }}</el-descriptions-item>
        
        <!-- 社保公积金明细 -->
        <el-descriptions-item label="养老保险 (个人)">¥ {{ formatMoney(currentRow.endowmentInsurancePersonal) }}</el-descriptions-item>
        <el-descriptions-item label="医疗保险 (个人)">¥ {{ formatMoney(currentRow.medicalInsurancePersonal) }}</el-descriptions-item>
        <el-descriptions-item label="失业保险 (个人)">¥ {{ formatMoney(currentRow.unemploymentInsurancePersonal) }}</el-descriptions-item>
        <el-descriptions-item label="住房公积金 (个人)">¥ {{ formatMoney(currentRow.housingFundPersonal) }}</el-descriptions-item>
        <el-descriptions-item label="缺勤扣款">¥ {{ formatMoney(currentRow.absenceDeduction) }}</el-descriptions-item>
        
        <el-descriptions-item label="扣款合计" style="font-weight: bold; color: #F56C6C;">¥ {{ formatMoney(currentRow.totalDeduction) }}</el-descriptions-item>
        <el-descriptions-item label="实发工资" :span="2">
          <span class="money-highlight" style="font-size: 18px; font-weight: bold;">
            ¥ {{ formatMoney(currentRow.netSalary) }}
          </span>
        </el-descriptions-item>
        
        <el-descriptions-item label="备注" :span="3">{{ currentRow.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
      <span slot="footer">
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </span>
    </el-dialog>

    <!-- 编辑对话框 -->
    <el-dialog
      title="编辑薪资"
      :visible.sync="editDialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form :model="salaryForm" :rules="salaryRules" ref="salaryForm" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="员工编号" prop="userId">
              <el-input v-model="salaryForm.userId" placeholder="请输入员工编号" @blur="handleUserIdBlur" disabled />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="年月" prop="yearMonth">
              <el-date-picker
                v-model="salaryForm.yearMonth"
                type="month"
                placeholder="选择年月"
                value-format="yyyy-MM"
                style="width: 100%"
                :disabled="true"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="员工姓名" prop="username">
              <el-input v-model="salaryForm.username" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="部门" prop="deptName">
              <el-input v-model="salaryForm.deptName" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="基本工资" prop="baseSalary">
              <el-input-number
                v-model="salaryForm.baseSalary"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="绩效工资" prop="performanceSalary">
              <el-input-number
                v-model="salaryForm.performanceSalary"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          

          
          <el-col :span="12">
            <el-form-item label="补贴" prop="allowance">
              <el-input-number
                v-model="salaryForm.allowance"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="缺勤扣款" prop="absenceDeduction">
              <el-input-number
                v-model="salaryForm.absenceDeduction"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          

          
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="salaryForm.status">
                <el-radio :label="0">待发放</el-radio>
                <el-radio :label="1">已发放</el-radio>
                <el-radio :label="2">已确认</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="发放时间">
              <el-input
                v-model="salaryForm.paymentDate"
                placeholder="状态为已发放时自动设置"
                disabled
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-model="salaryForm.remark"
                type="textarea"
                :rows="2"
                placeholder="请输入备注"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer">
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitLoading">确定</el-button>
      </span>
    </el-dialog>

    <!-- 新增对话框 -->
    <el-dialog
      title="新增薪资"
      :visible.sync="addDialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form :model="addForm" :rules="addRules" ref="addForm" label-width="120px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="员工编号" prop="userId">
              <el-input v-model="addForm.userId" placeholder="请输入员工编号" @blur="handleAddUserIdBlur" @keyup.enter.native="handleAddUserIdBlur" />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="年月" prop="yearMonth">
              <el-date-picker
                v-model="addForm.yearMonth"
                type="month"
                placeholder="选择年月"
                value-format="yyyy-MM"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="员工姓名" prop="username">
              <el-input v-model="addForm.username" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="部门" prop="deptName">
              <el-input v-model="addForm.deptName" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="公司" prop="companyName">
              <el-input v-model="addForm.companyName" placeholder="自动填充" disabled />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="基本工资" prop="baseSalary">
              <el-input-number
                v-model="addForm.baseSalary"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="绩效工资" prop="performanceSalary">
              <el-input-number
                v-model="addForm.performanceSalary"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          
          <el-col :span="12">
            <el-form-item label="补贴" prop="allowance">
              <el-input-number
                v-model="addForm.allowance"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          


          
          <el-col :span="12">
            <el-form-item label="缺勤扣款" prop="absenceDeduction">
              <el-input-number
                v-model="addForm.absenceDeduction"
                :precision="2"
                :step="100"
                :min="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="addForm.status" @change="handleAddStatusChange">
                <el-radio :label="0">待发放</el-radio>
                <el-radio :label="1">已发放</el-radio>
                <el-radio :label="2">已确认</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          
          <el-col :span="12">
            <el-form-item label="发放时间">
              <el-input
                v-model="addForm.paymentDate"
                placeholder="状态为已发放时自动设置"
                disabled
              />
            </el-form-item>
          </el-col>
          
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input
                v-model="addForm.remark"
                type="textarea"
                :rows="2"
                placeholder="请输入备注"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer">
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleAddSubmit" :loading="submitLoading">确定</el-button>
      </span>
    </el-dialog>

    <!-- 批量计算对话框 -->
    <el-dialog
      title="批量计算薪资"
      :visible.sync="batchCalculateDialogVisible"
      width="500px"
    >
      <el-form label-width="100px">
        <el-form-item label="选择年月">
          <el-date-picker
            v-model="batchCalculateYearMonth"
            type="month"
            placeholder="选择年月"
            value-format="yyyy-MM"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button @click="batchCalculateDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmBatchCalculate" :loading="submitLoading">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { page, saveOrUpdateSalary, deleteSalary, deleteBatchSalaries, batchCalculate, exportSalaryExcel } from '@/api/salary'
import { getDepartmentList, getCompanyList } from '@/api/department'
import { getEmployeeByUserId } from '@/api/employee'

export default {
  name: 'SalaryList',
  data() {
    return {
      // 查询参数
      queryParams: {
        yearMonth: null,
        companyId: null,
        deptId: null,
        username: null,
        pageNum: 1,
        pageSize: 10
      },
      
      // 公司列表
      companyList: [],
      
      // 部门列表
      deptList: [],
      
      // 薪资列表
      salaryList: [],
      
      // 加载状态
      loading: true,
      submitLoading: false,
      
      // 分页
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      
      // 选中的行
      selectedRows: [],
      
      // 详情对话框
      detailDialogVisible: false,
      currentRow: null,
      
      // 编辑对话框
      editDialogVisible: false,
      salaryForm: {
        id: null,
        userId: null,
        username: '',
        deptName: '',
        yearMonth: null,
        baseSalary: 0,
        performanceSalary: 0,
        positionSalary: 0,
        fullAttendanceBonus: 0,
        allowance: 0,
        otherIncome: 0,
        endowmentInsurancePersonal: 0,
        medicalInsurancePersonal: 0,
        unemploymentInsurancePersonal: 0,
        housingFundPersonal: 0,
        individualIncomeTax: 0,
        absenceDeduction: 0,
        otherDeduction: 0,
        status: 0,
        paymentDate: null,  // 发放时间
        remark: ''
      },
      salaryRules: {
        baseSalary: [{ required: true, message: '请输入基本工资', trigger: 'blur' }]
      },
      
      // 新增对话框
      addDialogVisible: false,
      addForm: {
        userId: null,
        username: '',
        deptId: null,  // ✅ 添加部门 ID 字段
        deptName: '',
        companyId: null,  // ✅ 添加公司 ID 字段
        companyName: '',  // ✅ 添加公司名称字段
        yearMonth: null,
        baseSalary: 0,
        performanceSalary: 0,
        positionSalary: 0,
        fullAttendanceBonus: 0,
        allowance: 0,
        otherIncome: 0,
        endowmentInsurancePersonal: 0,
        medicalInsurancePersonal: 0,
        unemploymentInsurancePersonal: 0,
        housingFundPersonal: 0,
        individualIncomeTax: 0,
        absenceDeduction: 0,
        otherDeduction: 0,
        status: 0,
        paymentDate: null,  // 发放时间
        remark: ''
      },
      addRules: {
        userId: [{ required: true, message: '请输入员工编号', trigger: 'blur' }],
        yearMonth: [{ required: true, message: '请选择年月', trigger: 'change' }],
        baseSalary: [{ required: true, message: '请输入基本工资', trigger: 'blur' }]
      },
      
      // 批量计算
      batchCalculateDialogVisible: false,
      batchCalculateYearMonth: null
    }
  },
  
  created() {
    this.loadCompanyList()
    this.loadDepartmentList()
    this.loadSalaryList()
  },
  
  methods: {
    // 加载公司列表
    async loadCompanyList() {
      try {
        const { data } = await getCompanyList()
        this.companyList = data || []
      } catch (error) {
        console.error('加载公司列表失败:', error)
      }
    },
    
    // 加载部门列表
    async loadDepartmentList() {
      // 如果没有选择公司，不加载部门列表
      if (!this.queryParams.companyId) {
        this.deptList = []
        return
      }
      
      try {
        const { data } = await getDepartmentList()
        // 筛选出属于选中公司的部门
        this.deptList = (data || []).filter(dept => dept.companyid === this.queryParams.companyId)
      } catch (error) {
        console.error('加载部门列表失败:', error)
      }
    },
    
    // 加载薪资列表
    async loadSalaryList() {
      this.loading = true
      try {
        // 使用 pagination 中的分页参数，而不是 queryParams 中的
        const params = {
          yearMonth: this.queryParams.yearMonth,
          companyId: this.queryParams.companyId,
          deptId: this.queryParams.deptId,
          username: this.queryParams.username,
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize
        }
        const response = await page(params)
        
        console.log('薪资列表请求参数:', params)
        console.log('薪资列表响应:', response)
        
        // 后端返回格式：{ code, msg, data: { list, total, pageNum, pageSize } }
        const pageData = response.data || {}
        
        this.salaryList = pageData.list || []
        this.pagination.total = pageData.total || 0
        this.pagination.pageNum = pageData.pageNum || 1
        this.pagination.pageSize = pageData.pageSize || 10
        
        console.log('解析后的数据:', {
          list: this.salaryList.length,
          total: this.pagination.total,
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize
        })
      } catch (error) {
        console.error('加载薪资列表失败:', error)
        this.$message.error('加载失败')
      } finally {
        this.loading = false
      }
    },
    
    // 查询
    handleQuery() {
      this.queryParams.pageNum = 1
      // 如果公司改变，重新加载部门列表
      this.loadDepartmentList()
      this.loadSalaryList()
    },
    
    // 重置
    resetQuery() {
      this.queryParams = {
        yearMonth: null,
        companyId: null,
        deptId: null,
        username: null,
        pageNum: 1,
        pageSize: 10
      }
      this.deptList = []
      this.loadSalaryList()
    },
    
    // 选择改变
    handleSelectionChange(selection) {
      this.selectedRows = selection
    },
    
    // 查看详情
    handleViewDetail(row) {
      this.currentRow = row
      this.detailDialogVisible = true
    },
    
    // 编辑
    async handleEdit(row) {
      this.salaryForm = {
        id: row.id,
        userId: row.userId,
        username: row.name || '',
        deptId: row.deptId || null,  // ✅ 保存部门 ID
        deptName: row.deptName || '',
        yearMonth: row.yearMonth,
        baseSalary: row.baseSalary || 0,
        performanceSalary: row.performanceSalary || 0,
        positionSalary: row.positionSalary || 0,
        fullAttendanceBonus: row.fullAttendanceBonus || 0,
        allowance: row.allowance || 0,
        otherIncome: row.otherIncome || 0,
        endowmentInsurancePersonal: row.endowmentInsurancePersonal || 0,
        medicalInsurancePersonal: row.medicalInsurancePersonal || 0,
        unemploymentInsurancePersonal: row.unemploymentInsurancePersonal || 0,
        housingFundPersonal: row.housingFundPersonal || 0,
        individualIncomeTax: row.individualIncomeTax || 0,
        absenceDeduction: row.absenceDeduction || 0,
        otherDeduction: row.otherDeduction || 0,
        status: row.status || 0,
        remark: row.remark || ''
      }
      
      // 如果没有员工姓名和部门信息，尝试查询
      if (!this.salaryForm.username && this.salaryForm.userId) {
        try {
          const res = await getEmployeeByUserId(this.salaryForm.userId)
          console.log('handleEdit 查询响应:', res)
          if (res.code === 1 && res.data) {
            // 注意：后端返回的字段是 name，不是 username
            this.salaryForm.username = res.data.name || ''
            this.salaryForm.deptName = res.data.departmentName || ''
            this.salaryForm.deptId = res.data.departmentId || null  // ✅ 保存部门 ID
            console.log('编辑时填充员工信息:', this.salaryForm.username, this.salaryForm.deptName, 'deptId:', this.salaryForm.deptId)
          }
        } catch (error) {
          console.error('查询员工信息失败:', error)
        }
      }
      
      this.editDialogVisible = true
    },
    
    // 新增
    handleAdd() {
      this.addForm = {
        userId: null,
        username: '',
        deptId: null,  // ✅ 添加部门 ID 字段
        deptName: '',
        yearMonth: new Date().toISOString().slice(0, 7),
        baseSalary: 0,
        performanceSalary: 0,
        positionSalary: 0,
        fullAttendanceBonus: 0,
        allowance: 0,
        otherIncome: 0,
        endowmentInsurancePersonal: 0,
        medicalInsurancePersonal: 0,
        unemploymentInsurancePersonal: 0,
        housingFundPersonal: 0,
        individualIncomeTax: 0,
        absenceDeduction: 0,
        otherDeduction: 0,
        status: 0,
        remark: ''
      }
      this.addDialogVisible = true
    },

    // 编辑时查询员工信息（由于 ID 字段禁用，不需要查询）
    async handleUserIdBlur() {
      // 编辑时 ID 字段禁用，这个方法实际上不会触发
      // 如果需要刷新员工信息，可以手动调用
      if (!this.salaryForm.userId) {
        this.salaryForm.username = ''
        this.salaryForm.deptName = ''
        return
      }

      try {
        const res = await getEmployeeByUserId(this.salaryForm.userId)
        console.log('handleUserIdBlur 响应:', res)
        
        if (res.code === 1 && res.data) {
          // 注意：后端返回的字段是 name，不是 username
          this.salaryForm.username = res.data.name || ''
          this.salaryForm.deptName = res.data.departmentName || ''
        } else {
          this.salaryForm.username = ''
          this.salaryForm.deptName = ''
        }
      } catch (error) {
        console.error('查询员工信息失败:', error)
        this.salaryForm.username = ''
        this.salaryForm.deptName = ''
      }
    },

    // 新增时输入员工 ID 后查询员工信息
    async handleAddUserIdBlur() {
      console.log('handleAddUserIdBlur 触发，userId:', this.addForm.userId)
      
      if (!this.addForm.userId) {
        this.addForm.username = ''
        this.addForm.deptName = ''
        this.addForm.companyName = ''
        this.addForm.companyId = null
        return
      }

      try {
        const res = await getEmployeeByUserId(this.addForm.userId)
        console.log('getEmployeeByUserId 响应:', res)
        
        if (res.code === 1 && res.data) {
          // 注意：后端返回的字段是 name，不是 username
          this.addForm.username = res.data.name || ''
          this.addForm.deptName = res.data.departmentName || ''
          this.addForm.deptId = res.data.departmentId || null  // ✅ 保存部门 ID
          // ✅ 保存公司信息
          this.addForm.companyId = res.data.companyId || null
          this.addForm.companyName = res.data.companyName || ''
          console.log('员工信息填充成功:', this.addForm.username, this.addForm.deptName, 'deptId:', this.addForm.deptId, 'companyName:', this.addForm.companyName)
          this.$message.success('员工信息加载成功')
        } else {
          console.warn('查询失败，code:', res.code, 'msg:', res.msg)
          this.$message.error(res.msg || '未找到该员工')
          this.addForm.username = ''
          this.addForm.deptName = ''
          this.addForm.companyName = ''
          this.addForm.companyId = null
        }
      } catch (error) {
        console.error('查询员工信息失败:', error)
        this.$message.error('查询员工信息失败：' + (error.message || '未知错误'))
        this.addForm.username = ''
        this.addForm.deptName = ''
        this.addForm.companyName = ''
        this.addForm.companyId = null
      }
    },
    
    // 新增页面状态改变时自动设置发放时间
    handleAddStatusChange(status) {
      if (status === 1) {
        const now = new Date()
        const year = now.getFullYear()
        const month = String(now.getMonth() + 1).padStart(2, '0')
        const day = String(now.getDate()).padStart(2, '0')
        const hour = String(now.getHours()).padStart(2, '0')
        const minute = String(now.getMinutes()).padStart(2, '0')
        const second = String(now.getSeconds()).padStart(2, '0')
        
        // 格式：yyyy-MM-ddTHH:mm:ss（ISO 8601 格式，后端可以解析为 LocalDateTime）
        this.addForm.paymentDate = `${year}-${month}-${day}T${hour}:${minute}:${second}`
        console.log('自动设置发放时间为:', this.addForm.paymentDate)
      } else {
        // 如果不是"已发放"状态，清空发放时间
        this.addForm.paymentDate = null
      }
    },
    
    // 提交新增
    async handleAddSubmit() {
      try {
        await this.$refs.addForm.validate()
        this.submitLoading = true
        
        // 确保提交的数据包含所有必要字段
        const submitData = {
          ...this.addForm,
          username: this.addForm.username,  // 员工姓名
          deptId: this.addForm.deptId,      // ✅ 部门 ID
          deptName: this.addForm.deptName,   // 部门名称
          companyId: this.addForm.companyId,  // ✅ 公司 ID
          companyName: this.addForm.companyName  // 公司名称
        }
        
        console.log('提交的新增数据:', submitData)
        
        // 调用保存接口
        await saveOrUpdateSalary(submitData)
        
        this.$message.success('新增成功')
        this.addDialogVisible = false
        this.loadSalaryList()
      } catch (error) {
        if (error !== false) {
          console.error('保存失败:', error)
          this.$message.error('保存失败')
        }
      } finally {
        this.submitLoading = false
      }
    },
    
    // 提交编辑
    async handleSubmit() {
      try {
        await this.$refs.salaryForm.validate()
        this.submitLoading = true
        
        // 如果状态改为"已发放"（状态值为 1），自动设置发放时间为当前时间
        if (this.salaryForm.status === 1) {
          const now = new Date()
          const year = now.getFullYear()
          const month = String(now.getMonth() + 1).padStart(2, '0')
          const day = String(now.getDate()).padStart(2, '0')
          const hour = String(now.getHours()).padStart(2, '0')
          const minute = String(now.getMinutes()).padStart(2, '0')
          const second = String(now.getSeconds()).padStart(2, '0')
          
          // 格式：yyyy-MM-ddTHH:mm:ss（ISO 8601 格式，后端可以解析为 LocalDateTime）
          this.salaryForm.paymentDate = `${year}-${month}-${day}T${hour}:${minute}:${second}`
          console.log('自动设置发放时间为:', this.salaryForm.paymentDate)
        }
        
        // 确保提交的数据包含所有必要字段
        const submitData = {
          ...this.salaryForm,
          username: this.salaryForm.username,  // 员工姓名
          deptId: this.salaryForm.deptId,      // ✅ 部门 ID
          deptName: this.salaryForm.deptName   // 部门
        }
        
        console.log('提交的编辑数据:', submitData)
        
        await saveOrUpdateSalary(submitData)
        
        this.$message.success('保存成功')
        this.editDialogVisible = false
        this.loadSalaryList()
      } catch (error) {
        if (error !== 'validate') {
          console.error('保存失败:', error)
          this.$message.error('保存失败')
        }
      } finally {
        this.submitLoading = false
      }
    },
    
    // 删除
    handleDelete(row) {
      this.$confirm('确认删除该薪资记录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteSalary(row.id)
          this.$message.success('删除成功')
          this.loadSalaryList()
        } catch (error) {
          console.error('删除失败:', error)
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },
    
    // 批量删除
    handleBatchDelete() {
      if (this.selectedRows.length === 0) {
        this.$message.warning('请选择要删除的记录')
        return
      }
      
      this.$confirm('确认删除选中的薪资记录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const ids = this.selectedRows.map(row => row.id)
          await deleteBatchSalaries(ids)
          this.$message.success('批量删除成功')
          this.selectedRows = []
          this.loadSalaryList()
        } catch (error) {
          console.error('批量删除失败:', error)
          this.$message.error('批量删除失败')
        }
      }).catch(() => {})
    },
    
    // 批量计算
    handleBatchCalculate() {
      this.batchCalculateYearMonth = new Date().toISOString().slice(0, 7)
      this.batchCalculateDialogVisible = true
    },
    
    // 确认批量计算
    async confirmBatchCalculate() {
      if (!this.batchCalculateYearMonth) {
        this.$message.warning('请选择年月')
        return
      }
      
      try {
        this.submitLoading = true
        await batchCalculate(this.batchCalculateYearMonth, [])
        this.$message.success('批量计算成功')
        this.batchCalculateDialogVisible = false
        this.loadSalaryList()
      } catch (error) {
        console.error('批量计算失败:', error)
        this.$message.error('批量计算失败')
      } finally {
        this.submitLoading = false
      }
    },
    
    // 导出
    async handleExport() {
      try {
        const exportLoading = this.$loading({
          lock: true,
          text: '正在导出 Excel...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        
        // 构建筛选条件
        const params = {}
        if (this.queryParams.yearMonth) {
          params.yearMonth = this.queryParams.yearMonth
        }
        if (this.queryParams.companyId) {
          params.companyId = this.queryParams.companyId
        }
        if (this.queryParams.deptId) {
          params.deptId = this.queryParams.deptId
        }
        if (this.queryParams.username) {
          params.username = this.queryParams.username
        }
        
        // 调用导出接口（使用 iframe 下载）
        await exportSalaryExcel(params)
        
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
    
    // 分页
    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.loadSalaryList()
    },
    
    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadSalaryList()
    },
    
    // 格式化金额
    formatMoney(money) {
      if (!money) return '0.00'
      return Number(money).toFixed(2)
    },
    
    // 格式化日期时间
    formatDateTime(dateTime) {
      if (!dateTime) return ''
      const date = new Date(dateTime)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hour = String(date.getHours()).padStart(2, '0')
      const minute = String(date.getMinutes()).padStart(2, '0')
      return `${year}-${month}-${day} ${hour}:${minute}`
    },
    
    // 获取状态类型
    getStatusType(status) {
      switch (status) {
        case 0:
          return 'warning'
        case 1:
          return 'success'
        case 2:
          return 'primary'
        default:
          return 'info'
      }
    },
    
    // 获取状态文本
    getStatusText(status) {
      switch (status) {
        case 0:
          return '待发放'
        case 1:
          return '已发放'
        case 2:
          return '已确认'
        default:
          return '未知'
      }
    }
  }
}
</script>

<style scoped>
.salary-container {
  padding: 20px;
}

.filter-card {
  margin-bottom: 20px;
}

.employee-info {
  display: flex;
  align-items: center;
}

.employee-name {
  font-weight: bold;
  color: #333;
}

.employee-email {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.money-positive {
  color: #67C23A;
  font-weight: bold;
}

.money-negative {
  color: #F56C6C;
  font-weight: bold;
}

.money-highlight {
  color: #E6A23C;
  font-weight: bold;
  font-size: 15px;
}

.pagination-container {
  margin-top: 20px;
}
</style>
