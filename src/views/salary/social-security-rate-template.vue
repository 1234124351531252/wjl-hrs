<template>
  <div class="rate-template-container">
    <!-- 筛选区 -->
    <div class="filter-bar">
      <el-input
        v-model="searchName"
        placeholder="搜索模板名称"
        clearable
        style="width: 200px; margin-right: 15px;"
        @keyup.enter.native="handleSearch"
      />
      <el-select
        v-model="searchPaymentLocation"
        placeholder="缴纳地"
        clearable
        style="width: 150px; margin-right: 15px;"
      >
        <el-option label="北京" value="北京" />
        <el-option label="上海" value="上海" />
        <el-option label="广州" value="广州" />
        <el-option label="深圳" value="深圳" />
      </el-select>
      <el-select
        v-model="searchStatus"
        placeholder="状态"
        clearable
        style="width: 120px; margin-right: 15px;"
      >
        <el-option label="启用" :value="1" />
        <el-option label="禁用" :value="0" />
      </el-select>
      <el-button type="primary" icon="el-icon-search" @click="handleSearch">查询</el-button>
      <el-button icon="el-icon-refresh" @click="resetSearch">重置</el-button>
      <el-button type="success" icon="el-icon-plus" @click="handleAdd">新增模板</el-button>
    </div>

    <!-- 表格 -->
    <el-table
      :data="templateList"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      style="width: 100%; margin-top: 20px;"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column prop="name" label="模板名称" width="150" />
      <el-table-column prop="paymentLocation" label="缴纳地" width="100" />
      <el-table-column label="养老保险比例" width="200">
        <template slot-scope="scope">
          <div>个人：{{ (scope.row.endowmentInsurancePersonalRate * 100).toFixed(2) }}%</div>
          <div>公司：{{ (scope.row.endowmentInsuranceCompanyRate * 100).toFixed(2) }}%</div>
        </template>
      </el-table-column>
      <el-table-column label="医疗保险比例" width="200">
        <template slot-scope="scope">
          <div>个人：{{ (scope.row.medicalInsurancePersonalRate * 100).toFixed(2) }}%</div>
          <div>公司：{{ (scope.row.medicalInsuranceCompanyRate * 100).toFixed(2) }}%</div>
        </template>
      </el-table-column>
      <el-table-column label="失业保险比例" width="200">
        <template slot-scope="scope">
          <div>个人：{{ (scope.row.unemploymentInsurancePersonalRate * 100).toFixed(2) }}%</div>
          <div>公司：{{ (scope.row.unemploymentInsuranceCompanyRate * 100).toFixed(2) }}%</div>
        </template>
      </el-table-column>
      <el-table-column label="公积金比例" width="200">
        <template slot-scope="scope">
          <div>个人：{{ (scope.row.housingFundPersonalRate * 100).toFixed(2) }}%</div>
          <div>公司：{{ (scope.row.housingFundCompanyRate * 100).toFixed(2) }}%</div>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="80" align="center">
        <template slot-scope="scope">
          <el-tag :type="scope.row.status === 1 ? 'success' : 'info'">{{ scope.row.statusText }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="sort" label="排序" width="80" align="center" />
      <el-table-column label="操作" fixed="right" width="200">
        <template slot-scope="scope">
          <el-button type="text" size="small" @click="handleEdit(scope.row)">编辑</el-button>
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
      />
      <span class="pagination-total">共 {{ pagination.total }} 条</span>
    </div>

    <!-- 编辑对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="900px"
      @close="handleDialogClose"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="140px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="模板名称" prop="name">
              <el-input v-model="form.name" placeholder="如：北京标准" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="缴纳地" prop="paymentLocation">
              <el-select v-model="form.paymentLocation" placeholder="请选择" style="width: 100%;">
                <el-option label="北京" value="北京" />
                <el-option label="上海" value="上海" />
                <el-option label="广州" value="广州" />
                <el-option label="深圳" value="深圳" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">养老保险比例（%）</el-divider>
        <el-row>
          <el-col :span="12">
            <el-form-item label="个人缴纳" prop="endowmentInsurancePersonalRate">
              <el-input-number 
                v-model="endowmentInsurancePersonalRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('endowmentInsurancePersonalRate', $event)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公司缴纳" prop="endowmentInsuranceCompanyRate">
              <el-input-number 
                v-model="endowmentInsuranceCompanyRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('endowmentInsuranceCompanyRate', $event)"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">医疗保险比例（%）</el-divider>
        <el-row>
          <el-col :span="12">
            <el-form-item label="个人缴纳" prop="medicalInsurancePersonalRate">
              <el-input-number 
                v-model="medicalInsurancePersonalRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('medicalInsurancePersonalRate', $event)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公司缴纳" prop="medicalInsuranceCompanyRate">
              <el-input-number 
                v-model="medicalInsuranceCompanyRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('medicalInsuranceCompanyRate', $event)"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">失业保险比例（%）</el-divider>
        <el-row>
          <el-col :span="12">
            <el-form-item label="个人缴纳" prop="unemploymentInsurancePersonalRate">
              <el-input-number 
                v-model="unemploymentInsurancePersonalRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('unemploymentInsurancePersonalRate', $event)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公司缴纳" prop="unemploymentInsuranceCompanyRate">
              <el-input-number 
                v-model="unemploymentInsuranceCompanyRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('unemploymentInsuranceCompanyRate', $event)"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">工伤/生育保险比例（%）</el-divider>
        <el-row>
          <el-col :span="12">
            <el-form-item label="工伤保险（公司）" prop="workInjuryInsuranceCompanyRate">
              <el-input-number 
                v-model="workInjuryInsuranceCompanyRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('workInjuryInsuranceCompanyRate', $event)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="生育保险（公司）" prop="maternityInsuranceCompanyRate">
              <el-input-number 
                v-model="maternityInsuranceCompanyRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('maternityInsuranceCompanyRate', $event)"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">住房公积金比例（%）</el-divider>
        <el-row>
          <el-col :span="12">
            <el-form-item label="个人缴纳" prop="housingFundPersonalRate">
              <el-input-number 
                v-model="housingFundPersonalRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('housingFundPersonalRate', $event)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公司缴纳" prop="housingFundCompanyRate">
              <el-input-number 
                v-model="housingFundCompanyRatePercent" 
                :min="0" 
                :max="100" 
                :precision="2" 
                step="0.1"
                style="width: 100%;"
                @change="onRateChange('housingFundCompanyRate', $event)"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="form.status">
                <el-radio :label="1">启用</el-radio>
                <el-radio :label="0">禁用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="排序" prop="sort">
              <el-input-number v-model="form.sort" :min="0" style="width: 100%;" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="description">
              <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入模板描述" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getTemplatePage, saveOrUpdateTemplate, deleteTemplate } from '@/api/social-security-rate-template'
import { getAllGrades } from '@/api/grade'

export default {
  name: 'SocialSecurityRateTemplate',
  data() {
    return {
      searchName: '',
      searchPaymentLocation: '',
      searchStatus: null,
      templateList: [],
      loading: false,
      selectedIds: [],
      pagination: {
        pageNum: 1,
        pageSize: 10,
        total: 0
      },
      dialogTitle: '',
      dialogVisible: false,
      submitLoading: false,
      form: {
        id: null,
        name: '',
        paymentLocation: '',
        endowmentInsurancePersonalRate: 0,
        endowmentInsuranceCompanyRate: 0,
        medicalInsurancePersonalRate: 0,
        medicalInsuranceCompanyRate: 0,
        unemploymentInsurancePersonalRate: 0,
        unemploymentInsuranceCompanyRate: 0,
        workInjuryInsuranceCompanyRate: 0,
        maternityInsuranceCompanyRate: 0,
        housingFundPersonalRate: 0,
        housingFundCompanyRate: 0,
        description: '',
        status: 1,
        sort: 0
      },
      // 百分比显示（用于界面展示）
      endowmentInsurancePersonalRatePercent: 0,
      endowmentInsuranceCompanyRatePercent: 0,
      medicalInsurancePersonalRatePercent: 0,
      medicalInsuranceCompanyRatePercent: 0,
      unemploymentInsurancePersonalRatePercent: 0,
      unemploymentInsuranceCompanyRatePercent: 0,
      workInjuryInsuranceCompanyRatePercent: 0,
      maternityInsuranceCompanyRatePercent: 0,
      housingFundPersonalRatePercent: 0,
      housingFundCompanyRatePercent: 0,
      // 职级相关
      gradeList: [],
      selectedGradeId: null,
      gradeMinSalary: 0,
      calculationResult: [],
      rules: {
        name: [{ required: true, message: '请输入模板名称', trigger: 'blur' }],
        paymentLocation: [{ required: true, message: '请选择缴纳地', trigger: 'change' }]
      }
    }
  },
  created() {
    this.loadTemplateList()
    this.loadGradeList()
  },
  methods: {
    async loadTemplateList() {
      this.loading = true
      try {
        const res = await getTemplatePage({
          pageNum: this.pagination.pageNum,
          pageSize: this.pagination.pageSize,
          name: this.searchName,
          paymentLocation: this.searchPaymentLocation,
          status: this.searchStatus
        })
        
        if (res.code === '0' || res.code === 0 || res.code === 1) {
          const pageData = res.data || {}
          const list = pageData.records || pageData.list || []
          // 为每条数据添加百分比显示字段（用于编辑时显示）
          this.templateList = list.map(item => ({
            ...item,
            endowmentInsurancePersonalRatePercent: (item.endowmentInsurancePersonalRate || 0) * 100,
            endowmentInsuranceCompanyRatePercent: (item.endowmentInsuranceCompanyRate || 0) * 100,
            medicalInsurancePersonalRatePercent: (item.medicalInsurancePersonalRate || 0) * 100,
            medicalInsuranceCompanyRatePercent: (item.medicalInsuranceCompanyRate || 0) * 100,
            unemploymentInsurancePersonalRatePercent: (item.unemploymentInsurancePersonalRate || 0) * 100,
            unemploymentInsuranceCompanyRatePercent: (item.unemploymentInsuranceCompanyRate || 0) * 100,
            workInjuryInsuranceCompanyRatePercent: (item.workInjuryInsuranceCompanyRate || 0) * 100,
            maternityInsuranceCompanyRatePercent: (item.maternityInsuranceCompanyRate || 0) * 100,
            housingFundPersonalRatePercent: (item.housingFundPersonalRate || 0) * 100,
            housingFundCompanyRatePercent: (item.housingFundCompanyRate || 0) * 100
          }))
          this.pagination.total = pageData.total || 0
        }
      } catch (error) {
        console.error('加载模板列表失败:', error)
        this.$message.error('加载失败')
      } finally {
        this.loading = false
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

    handleSearch() {
      this.pagination.pageNum = 1
      this.loadTemplateList()
    },

    resetSearch() {
      this.searchName = ''
      this.searchPaymentLocation = ''
      this.searchStatus = null
      this.pagination.pageNum = 1
      this.loadTemplateList()
    },

    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },

    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.pageNum = 1
      this.loadTemplateList()
    },

    handleCurrentChange(page) {
      this.pagination.pageNum = page
      this.loadTemplateList()
    },

    handleAdd() {
      this.dialogTitle = '新增社保比例模板'
      this.form = {
        id: null,
        name: '',
        paymentLocation: '',
        endowmentInsurancePersonalRate: 0,
        endowmentInsuranceCompanyRate: 0,
        medicalInsurancePersonalRate: 0,
        medicalInsuranceCompanyRate: 0,
        unemploymentInsurancePersonalRate: 0,
        unemploymentInsuranceCompanyRate: 0,
        workInjuryInsuranceCompanyRate: 0,
        maternityInsuranceCompanyRate: 0,
        housingFundPersonalRate: 0,
        housingFundCompanyRate: 0,
        description: '',
        status: 1,
        sort: 0
      }
      this.resetRatePercents()
      this.dialogVisible = true
    },

    handleEdit(row) {
      this.dialogTitle = '编辑社保比例模板'
      // 复制原始数据，注意要复制百分比字段
      this.form = { 
        ...row,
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
      
      // 从已添加的百分比字段读取，如果没有则从小数转换
      this.endowmentInsurancePersonalRatePercent = row.endowmentInsurancePersonalRatePercent !== undefined 
        ? row.endowmentInsurancePersonalRatePercent 
        : (row.endowmentInsurancePersonalRate || 0) * 100
      this.endowmentInsuranceCompanyRatePercent = row.endowmentInsuranceCompanyRatePercent !== undefined 
        ? row.endowmentInsuranceCompanyRatePercent 
        : (row.endowmentInsuranceCompanyRate || 0) * 100
      this.medicalInsurancePersonalRatePercent = row.medicalInsurancePersonalRatePercent !== undefined 
        ? row.medicalInsurancePersonalRatePercent 
        : (row.medicalInsurancePersonalRate || 0) * 100
      this.medicalInsuranceCompanyRatePercent = row.medicalInsuranceCompanyRatePercent !== undefined 
        ? row.medicalInsuranceCompanyRatePercent 
        : (row.medicalInsuranceCompanyRate || 0) * 100
      this.unemploymentInsurancePersonalRatePercent = row.unemploymentInsurancePersonalRatePercent !== undefined 
        ? row.unemploymentInsurancePersonalRatePercent 
        : (row.unemploymentInsurancePersonalRate || 0) * 100
      this.unemploymentInsuranceCompanyRatePercent = row.unemploymentInsuranceCompanyRatePercent !== undefined 
        ? row.unemploymentInsuranceCompanyRatePercent 
        : (row.unemploymentInsuranceCompanyRate || 0) * 100
      this.workInjuryInsuranceCompanyRatePercent = row.workInjuryInsuranceCompanyRatePercent !== undefined 
        ? row.workInjuryInsuranceCompanyRatePercent 
        : (row.workInjuryInsuranceCompanyRate || 0) * 100
      this.maternityInsuranceCompanyRatePercent = row.maternityInsuranceCompanyRatePercent !== undefined 
        ? row.maternityInsuranceCompanyRatePercent 
        : (row.maternityInsuranceCompanyRate || 0) * 100
      this.housingFundPersonalRatePercent = row.housingFundPersonalRatePercent !== undefined 
        ? row.housingFundPersonalRatePercent 
        : (row.housingFundPersonalRate || 0) * 100
      this.housingFundCompanyRatePercent = row.housingFundCompanyRatePercent !== undefined 
        ? row.housingFundCompanyRatePercent 
        : (row.housingFundCompanyRate || 0) * 100
      
      // 重置职级选择和计算结果
      this.selectedGradeId = null
      this.gradeMinSalary = 0
      this.calculationResult = []
      
      this.dialogVisible = true
    },

    handleDelete(row) {
      this.$confirm('确定要删除该模板吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteTemplate(row.id)
          this.$message.success('删除成功')
          this.loadTemplateList()
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    async handleSubmit() {
      try {
        await this.$refs.formRef.validate()
        
        this.submitLoading = true
        
        // 保存实际的比例值（从百分比字段转换为小数）
        // 优先使用百分比字段的值，如果没有则从 form 中的小数值转换
        const submitData = {
          id: this.form.id,
          name: this.form.name,
          paymentLocation: this.form.paymentLocation,
          description: this.form.description,
          status: this.form.status,
          sort: this.form.sort,
          endowmentInsurancePersonalRate: (this.endowmentInsurancePersonalRatePercent !== undefined && this.endowmentInsurancePersonalRatePercent !== 0) 
            ? this.endowmentInsurancePersonalRatePercent / 100 
            : (this.form.endowmentInsurancePersonalRate || 0),
          endowmentInsuranceCompanyRate: (this.endowmentInsuranceCompanyRatePercent !== undefined && this.endowmentInsuranceCompanyRatePercent !== 0) 
            ? this.endowmentInsuranceCompanyRatePercent / 100 
            : (this.form.endowmentInsuranceCompanyRate || 0),
          medicalInsurancePersonalRate: (this.medicalInsurancePersonalRatePercent !== undefined && this.medicalInsurancePersonalRatePercent !== 0) 
            ? this.medicalInsurancePersonalRatePercent / 100 
            : (this.form.medicalInsurancePersonalRate || 0),
          medicalInsuranceCompanyRate: (this.medicalInsuranceCompanyRatePercent !== undefined && this.medicalInsuranceCompanyRatePercent !== 0) 
            ? this.medicalInsuranceCompanyRatePercent / 100 
            : (this.form.medicalInsuranceCompanyRate || 0),
          unemploymentInsurancePersonalRate: (this.unemploymentInsurancePersonalRatePercent !== undefined && this.unemploymentInsurancePersonalRatePercent !== 0) 
            ? this.unemploymentInsurancePersonalRatePercent / 100 
            : (this.form.unemploymentInsurancePersonalRate || 0),
          unemploymentInsuranceCompanyRate: (this.unemploymentInsuranceCompanyRatePercent !== undefined && this.unemploymentInsuranceCompanyRatePercent !== 0) 
            ? this.unemploymentInsuranceCompanyRatePercent / 100 
            : (this.form.unemploymentInsuranceCompanyRate || 0),
          workInjuryInsuranceCompanyRate: (this.workInjuryInsuranceCompanyRatePercent !== undefined && this.workInjuryInsuranceCompanyRatePercent !== 0) 
            ? this.workInjuryInsuranceCompanyRatePercent / 100 
            : (this.form.workInjuryInsuranceCompanyRate || 0),
          maternityInsuranceCompanyRate: (this.maternityInsuranceCompanyRatePercent !== undefined && this.maternityInsuranceCompanyRatePercent !== 0) 
            ? this.maternityInsuranceCompanyRatePercent / 100 
            : (this.form.maternityInsuranceCompanyRate || 0),
          housingFundPersonalRate: (this.housingFundPersonalRatePercent !== undefined && this.housingFundPersonalRatePercent !== 0) 
            ? this.housingFundPersonalRatePercent / 100 
            : (this.form.housingFundPersonalRate || 0),
          housingFundCompanyRate: (this.housingFundCompanyRatePercent !== undefined && this.housingFundCompanyRatePercent !== 0) 
            ? this.housingFundCompanyRatePercent / 100 
            : (this.form.housingFundCompanyRate || 0)
        }
        
        console.log('提交数据:', submitData)
        
        await saveOrUpdateTemplate(submitData)
        
        this.$message.success('保存成功')
        this.dialogVisible = false
        this.loadTemplateList()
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
        endowmentInsurancePersonalRate: (this.endowmentInsurancePersonalRatePercent || 0) / 100,
        endowmentInsuranceCompanyRate: (this.endowmentInsuranceCompanyRatePercent || 0) / 100,
        medicalInsurancePersonalRate: (this.medicalInsurancePersonalRatePercent || 0) / 100,
        medicalInsuranceCompanyRate: (this.medicalInsuranceCompanyRatePercent || 0) / 100,
        unemploymentInsurancePersonalRate: (this.unemploymentInsurancePersonalRatePercent || 0) / 100,
        unemploymentInsuranceCompanyRate: (this.unemploymentInsuranceCompanyRatePercent || 0) / 100,
        workInjuryInsuranceCompanyRate: (this.workInjuryInsuranceCompanyRatePercent || 0) / 100,
        maternityInsuranceCompanyRate: (this.maternityInsuranceCompanyRatePercent || 0) / 100,
        housingFundPersonalRate: (this.housingFundPersonalRatePercent || 0) / 100,
        housingFundCompanyRate: (this.housingFundCompanyRatePercent || 0) / 100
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

    // 比例变化处理（输入的是百分比，存储为小数）
    onRateChange(field, value) {
      // value 是百分比值，需要转换为小数
      this.form[field] = value / 100
      // 同时更新对应的百分比字段，确保提交时使用正确的值
      if (field === 'endowmentInsurancePersonalRate') {
        this.endowmentInsurancePersonalRatePercent = value
      } else if (field === 'endowmentInsuranceCompanyRate') {
        this.endowmentInsuranceCompanyRatePercent = value
      } else if (field === 'medicalInsurancePersonalRate') {
        this.medicalInsurancePersonalRatePercent = value
      } else if (field === 'medicalInsuranceCompanyRate') {
        this.medicalInsuranceCompanyRatePercent = value
      } else if (field === 'unemploymentInsurancePersonalRate') {
        this.unemploymentInsurancePersonalRatePercent = value
      } else if (field === 'unemploymentInsuranceCompanyRate') {
        this.unemploymentInsuranceCompanyRatePercent = value
      } else if (field === 'workInjuryInsuranceCompanyRate') {
        this.workInjuryInsuranceCompanyRatePercent = value
      } else if (field === 'maternityInsuranceCompanyRate') {
        this.maternityInsuranceCompanyRatePercent = value
      } else if (field === 'housingFundPersonalRate') {
        this.housingFundPersonalRatePercent = value
      } else if (field === 'housingFundCompanyRate') {
        this.housingFundCompanyRatePercent = value
      }
      
      // 如果已经选择了职级并设置了最低工资，重新计算
      if (this.gradeMinSalary && this.gradeMinSalary > 0) {
        this.calculateByGrade()
      }
    },

    // 重置比例输入框
    resetRatePercents() {
      this.endowmentInsurancePersonalRatePercent = 0
      this.endowmentInsuranceCompanyRatePercent = 0
      this.medicalInsurancePersonalRatePercent = 0
      this.medicalInsuranceCompanyRatePercent = 0
      this.unemploymentInsurancePersonalRatePercent = 0
      this.unemploymentInsuranceCompanyRatePercent = 0
      this.workInjuryInsuranceCompanyRatePercent = 0
      this.maternityInsuranceCompanyRatePercent = 0
      this.housingFundPersonalRatePercent = 0
      this.housingFundCompanyRatePercent = 0
    }
  }
}
</script>

<style lang="scss" scoped>
.rate-template-container {
  padding: 20px;
  background: #fff;
  min-height: calc(100vh - 84px);
}

.filter-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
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
