<template>
  <div class="employee-detail-container">
    <!-- 顶部员工信息栏 -->
    <div class="employee-header">
      <div class="header-left">
        <el-avatar :size="64" :src="employee.avatar" class="header-avatar"></el-avatar>
        <div class="header-info">
          <div class="header-name">
            <span class="name">{{ employee.name }}</span>
            <el-tag :type="getStatusTagType(employee.status)" size="small" class="status-tag">
              {{ getStatusName(employee.status) }}
            </el-tag>
          </div>
          <div class="header-meta">
            <span class="meta-item">{{ employee.employeeNo }}</span>
            <span class="meta-divider">|</span>
            <span class="meta-item">{{ employee.companyName }}</span>
            <span class="meta-divider">|</span>
            <span class="meta-item">{{ employee.departmentName }}</span>
            <span class="meta-divider">|</span>
            <span class="meta-item">{{ employee.positionName }}</span>
            <span class="meta-divider">|</span>
            <span class="meta-item">{{ employee.phone }}</span>
          </div>
        </div>
      </div>
      <div class="header-right">
        <el-button size="small" icon="el-icon-user" @click="handlePerfectInfo">完善变更信息</el-button>
        <el-button size="small" icon="el-icon-share" @click="handleInitiate">发起调动</el-button>
        <el-button size="small" icon="el-icon-printer" @click="handlePrint">打印员工档案</el-button>
        <el-dropdown trigger="click">
          <el-button size="small">
            更多 <i class="el-icon-arrow-down el-icon--right"></i>
          </el-button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item @click.native="handleEdit">编辑档案</el-dropdown-item>
            <el-dropdown-item @click.native="handleDelete" class="danger-item">删除档案</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>

    <!-- Tabs 标签页 -->
    <el-tabs v-model="activeTab" class="detail-tabs">
      <el-tab-pane name="basic">
        <span slot="label">
          <i class="el-icon-user-solid"></i>
          基本信息
        </span>
      </el-tab-pane>
      <el-tab-pane name="education">
        <span slot="label">
          <i class="el-icon-notebook-2"></i>
          教育经历
        </span>
      </el-tab-pane>
      <el-tab-pane name="work">
        <span slot="label">
          <i class="el-icon-suitcase"></i>
          工作经历
        </span>
      </el-tab-pane>
      <el-tab-pane name="family">
        <span slot="label">
          <i class="el-icon-user"></i>
          家庭成员
        </span>
      </el-tab-pane>
      <el-tab-pane name="salary">
        <span slot="label">
          <i class="el-icon-coin"></i>
          工资社保
        </span>
      </el-tab-pane>
      <el-tab-pane name="certificate">
        <span slot="label">
          <i class="el-icon-medal"></i>
          专业证书
        </span>
      </el-tab-pane>
    </el-tabs>

    <!-- 基本信息内容 -->
    <div v-show="activeTab === 'basic'" class="tab-content">
      <!-- 个人信息 -->
      <div class="info-section">
        <div class="section-header">
          <h3 class="section-title">个人信息</h3>
          <el-button v-if="!isEditMode" type="text" size="small" icon="el-icon-edit" @click="handleEdit">
            编辑
          </el-button>
        </div>
        <el-row :gutter="40" class="info-grid">
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">姓名</span>
              <span class="info-value">{{ employee.name }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">证件类型</span>
              <span class="info-value">居民身份证</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">证件号码</span>
              <span class="info-value">{{ employee.idNumber || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">性别</span>
              <span class="info-value">{{ getGenderName(employee.gender) }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">民族</span>
              <span class="info-value">{{ employee.nation || '汉族' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">政治面貌</span>
              <span class="info-value">{{ getPoliticalStatusName(employee.politicalStatus) }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">出生年月</span>
              <span class="info-value">{{ employee.birthDate || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">婚姻状况</span>
              <span class="info-value">{{ employee.maritalStatus || '未婚' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">国籍</span>
              <span class="info-value">{{ employee.nationality || '中国' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">籍贯</span>
              <span class="info-value">{{ employee.nativePlace || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">户口性质</span>
              <span class="info-value">{{ employee.householdType || '城镇户口' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">户口所在地</span>
              <span class="info-value">{{ employee.householdLocation || '-' }}</span>
            </div>
          </el-col>
        </el-row>
      </div>

      <!-- 任职信息 -->
      <div class="info-section">
        <div class="section-header">
          <h3 class="section-title">任职信息</h3>
          <el-button v-if="!isEditMode" type="text" size="small" icon="el-icon-edit" @click="handleEdit">
            编辑
          </el-button>
        </div>
        <el-row :gutter="40" class="info-grid">
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">工号</span>
              <span class="info-value">{{ employee.employeeNo }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">部门</span>
              <span class="info-value">{{ employee.departmentName }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">岗位</span>
              <span class="info-value">{{ employee.positionName || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">职级</span>
              <span class="info-value">{{ employee.gradeName || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">人员状态</span>
              <el-tag :type="getStatusTagType(employee.status)" size="small">
                {{ getStatusName(employee.status) }}
              </el-tag>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">工作性质</span>
              <span class="info-value">{{ getWorkNatureName(employee.workNature) }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">工龄</span>
              <span class="info-value">{{ calculateWorkYears(employee.entryDate) }} 年</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">司龄</span>
              <span class="info-value">{{ calculateCompanyYears(employee.entryDate) }} 天</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">入职时间</span>
              <span class="info-value">{{ employee.entryDate || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">转正周期</span>
              <span class="info-value">{{ employee.probationPeriod || '3个月' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">校正时间</span>
              <span class="info-value">{{ employee.regularDate || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">离职时间</span>
              <span class="info-value">{{ employee.resignationDate || '-' }}</span>
            </div>
          </el-col>
        </el-row>
      </div>

      <!-- 通讯录信息 -->
      <div class="info-section">
        <div class="section-header">
          <h3 class="section-title">通讯录信息</h3>
          <el-button v-if="!isEditMode" type="text" size="small" icon="el-icon-edit" @click="handleEdit">
            编辑
          </el-button>
        </div>
        <el-row :gutter="40" class="info-grid">
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">手机号码</span>
              <span class="info-value">{{ employee.phone }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">个人邮箱</span>
              <span class="info-value">{{ employee.email || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">微信</span>
              <span class="info-value">{{ employee.wechat || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">QQ</span>
              <span class="info-value">{{ employee.qq || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">现居住地</span>
              <span class="info-value">{{ employee.currentAddress || '-' }}</span>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="info-row">
              <span class="info-label">家庭住址</span>
              <span class="info-value">{{ employee.homeAddress || '-' }}</span>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <!-- 其他标签页占位 -->
    <div v-show="activeTab !== 'basic'" class="tab-placeholder">
      <el-empty :description="getTabDescription(activeTab)"></el-empty>
    </div>

    <!-- 编辑对话框 -->
    <el-dialog
      title="编辑员工档案"
      :visible.sync="editDialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form :model="editForm" label-width="120px" class="edit-form">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="姓名">
              <el-input v-model="editForm.name" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机号">
              <el-input v-model="editForm.phone" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱">
              <el-input v-model="editForm.email" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="身份证号">
              <el-input v-model="editForm.idNumber" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期">
              <el-date-picker
                v-model="editForm.birthDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-select v-model="editForm.gender" placeholder="请选择" style="width: 100%;">
                <el-option label="男" :value="1"></el-option>
                <el-option label="女" :value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </el-dialog>

    <!-- 发起调动对话框 -->
    <el-dialog
      title="发起调动"
      :visible.sync="transferDialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="transferForm"
        :model="transferForm"
        :rules="transferRules"
        label-width="120px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="员工姓名">
              <el-input v-model="employee.name" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="调动类型" prop="transferType">
              <el-select v-model="transferForm.transferType" placeholder="请选择调动类型" style="width: 100%;">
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
                v-model="transferForm.transferReason"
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
              <el-input v-model="employee.departmentName" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原岗位">
              <el-input v-model="employee.positionName" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="原职级">
              <el-input v-model="employee.gradeName" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="原职务">
              <el-input v-model="transferForm.originalJobTitle" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="原公司">
              <el-input v-model="employee.companyName" disabled />
            </el-form-item>
          </el-col>
        </el-row>

        <el-divider content-position="left">调动后信息</el-divider>

        <el-row>
          <el-col :span="12">
            <el-form-item label="调动部门" prop="newDepartmentId">
              <el-select v-model="transferForm.newDepartmentId" placeholder="请选择部门" style="width: 100%;" @change="handleNewDepartmentChange">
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
              <el-select v-model="transferForm.newPositionId" placeholder="请选择岗位" style="width: 100%;">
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
              <el-select v-model="transferForm.newGradeId" placeholder="请选择职级" style="width: 100%;">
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
              <el-input v-model="transferForm.newJobTitle" placeholder="请输入调动职务" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="生效日期" prop="effectiveDate">
              <el-date-picker
                v-model="transferForm.effectiveDate"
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
        <el-button @click="transferDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleTransferSubmit" :loading="transferLoading">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getEmployeeById, updateEmployee, deleteEmployee } from '@/api/employee'
import { createTransfer } from '@/api/transfer'
import { getDepartmentList } from '@/api/department'
import request from '@/utils/request'

export default {
  name: 'EmployeeDetail',
  components: {},
  data() {
    return {
      employeeId: null,
      activeTab: 'basic',
      isEditMode: false,
      editDialogVisible: false,
      employee: {
        avatar: '',
        name: '',
        employeeNo: '',
        companyName: '',
        departmentName: '',
        positionName: '',
        phone: '',
        status: 1,
        // 个人信息
        englishName: '',
        idNumber: '',
        gender: 0,
        nation: '汉族',
        politicalStatus: '群众',
        birthDate: '',
        maritalStatus: '未婚',
        nationality: '中国',
        nativePlace: '',
        householdType: '城镇户口',
        householdLocation: '',
        // 任职信息
        gradeName: '',
        workNature: null,
        entryDate: '',
        probationPeriod: '3个月',
        regularDate: '',
        resignationDate: '',
        // 通讯录信息
        email: '',
        wechat: '',
        qq: '',
        currentAddress: '',
        homeAddress: ''
      },
      editForm: {
        name: '',
        phone: '',
        email: '',
        idNumber: '',
        birthDate: '',
        gender: 0
      },
      // 调动相关
      transferDialogVisible: false,
      transferLoading: false,
      departmentList: [],
      postList: [],
      gradeList: [],
      transferForm: {
        employeeId: null,
        transferType: '',
        transferReason: '',
        // 原信息
        originalDepartmentId: null,
        originalDepartmentName: '',
        originalPositionId: null,
        originalPositionName: '',
        originalGradeId: null,
        originalGradeName: '',
        originalJobTitle: '',
        originalCompanyId: null,
        originalCompanyName: '',
        // 新信息
        newDepartmentId: null,
        newDepartmentName: '',
        newPositionId: null,
        newPositionName: '',
        newGradeId: null,
        newGradeName: '',
        newJobTitle: '',
        newCompanyId: null,
        newCompanyName: '',
        effectiveDate: ''
      },
      transferRules: {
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
  created() {
    this.employeeId = this.$route.query.id || this.$route.params.id
    // 检查是否为编辑模式
    this.isEditMode = this.$route.query.mode === 'edit'
    if (this.employeeId) {
      this.loadEmployeeDetail()
    }
  },
  methods: {
    async loadEmployeeDetail() {
      try {
        const res = await getEmployeeById(this.employeeId)
        
        if (res.code === 1 && res.data) {
          const data = res.data
          
          // 映射后端数据到前端字段
          this.employee = {
            avatar: data.avatar || '',
            name: data.name || '-',
            employeeNo: data.employeeNo || '-',
            companyName: data.companyName || '-',
            departmentName: data.departmentName || '-',
            positionName: data.positionName || '-',
            phone: data.phone || '-',
            status: data.status || 1,
            // 个人信息
            englishName: data.englishName || '',
            idNumber: data.idNumber || '',
            gender: data.gender || 0,
            nation: data.nation || '汉族',
            politicalStatus: data.politicalStatus || '群众',
            birthDate: data.birthDate || '',
            maritalStatus: data.maritalStatus || '未婚',
            nationality: data.nationality || '中国',
            nativePlace: data.nativePlace || '',
            householdType: data.householdType || '城镇户口',
            householdLocation: data.householdLocation || '',
            // 任职信息
            gradeName: data.gradeName || '',
            workNature: data.workNature,
            entryDate: data.entryDate || '',
            probationPeriod: data.probationPeriod || '3个月',
            regularDate: data.regularDate || '',
            resignationDate: data.resignationDate || '',
            // 通讯录信息
            email: data.email || '',
            wechat: data.wechat || '',
            qq: data.qq || '',
            currentAddress: data.currentAddress || '',
            homeAddress: data.homeAddress || ''
          }
        } else {
          this.$message.error('加载员工详情失败：' + (res.msg || '未知错误'))
        }
      } catch (error) {
        console.error('加载员工详情失败:', error)
        this.$message.error('加载员工详情失败：' + error.message)
      }
    },

    // 获取状态标签类型
    getStatusTagType(status) {
      const typeMap = {
        0: 'info',    // 离职
        1: 'success', // 在职
        2: 'warning'  // 试用期
      }
      return typeMap[status] || 'info'
    },

    // 获取状态名称
    getStatusName(status) {
      const nameMap = {
        0: '离职',
        1: '在职',
        2: '试用期'
      }
      return nameMap[status] || '未知'
    },

    // 获取性别名称
    getGenderName(gender) {
      const nameMap = {
        0: '未知',
        1: '男',
        2: '女'
      }
      return nameMap[gender] || '未知'
    },

    // 获取工作性质名称
    getWorkNatureName(nature) {
      const nameMap = {
        '1': '正式',
        '2': '外包',
        '3': '实习生',
        null: '-',
        '': '-'
      }
      return nameMap[nature] || nature || '-'
    },

    // 获取政治面貌名称
    getPoliticalStatusName(status) {
      const nameMap = {
        1: '群众',
        2: '团员',
        3: '党员',
        '1': '群众',
        '2': '团员',
        '3': '党员',
        null: '群众',
        '': '群众'
      }
      return nameMap[status] || status || '群众'
    },

    // 计算工龄（年）
    calculateWorkYears(entryDate) {
      if (!entryDate) return 0
      const entry = new Date(entryDate)
      const now = new Date()
      const diffTime = Math.abs(now - entry)
      const diffYears = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365))
      return diffYears
    },

    // 计算司龄（天）
    calculateCompanyYears(entryDate) {
      if (!entryDate) return 0
      const entry = new Date(entryDate)
      const now = new Date()
      const diffTime = Math.abs(now - entry)
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
      return diffDays
    },

    // 获取标签页描述
    getTabDescription(tab) {
      const descMap = {
        education: '教育经历信息',
        work: '工作经历信息',
        family: '家庭成员信息',
        salary: '工资社保信息',
        certificate: '专业证书信息'
      }
      return descMap[tab] || '暂无数据'
    },

    // 完善变更信息
    handlePerfectInfo() {
      this.$message.info('完善变更信息功能开发中')
    },

    // 发起调动
    handleInitiate() {
      this.transferDialogVisible = true
      this.resetTransferForm()
      this.loadDepartmentList()
      this.loadPostList()
      this.loadGradeList()
    },

    // 重置调动表单
    resetTransferForm() {
      this.transferForm = {
        employeeId: this.employeeId,
        transferType: '',
        transferReason: '',
        // 原信息
        originalDepartmentId: null,
        originalDepartmentName: this.employee.departmentName || '',
        originalPositionId: null,
        originalPositionName: this.employee.positionName || '',
        originalGradeId: null,
        originalGradeName: this.employee.gradeName || '',
        originalJobTitle: this.employee.positionName || '',
        originalCompanyId: null,
        originalCompanyName: this.employee.companyName || '',
        // 新信息
        newDepartmentId: null,
        newDepartmentName: '',
        newPositionId: null,
        newPositionName: '',
        newGradeId: null,
        newGradeName: '',
        newJobTitle: '',
        newCompanyId: null,
        newCompanyName: '',
        effectiveDate: ''
      }
      if (this.$refs.transferForm) {
        this.$refs.transferForm.resetFields()
      }
    },

    // 加载部门列表
    async loadDepartmentList() {
      try {
        const res = await getDepartmentList()
        this.departmentList = res.data || []
      } catch (error) {
        console.error('加载部门列表失败', error)
      }
    },

    // 加载岗位列表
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

    // 加载职级列表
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

    // 新部门变更
    handleNewDepartmentChange(departmentId) {
      const dept = this.departmentList.find(d => d.id === departmentId)
      if (dept) {
        this.transferForm.newDepartmentName = dept.name
      }
    },

    // 提交调动
    async handleTransferSubmit() {
      await this.$refs.transferForm.validate(async (valid) => {
        if (!valid) return

        this.transferLoading = true
        try {
          // 设置岗位和职级名称
          const post = this.postList.find(p => p.id === this.transferForm.newPositionId)
          this.transferForm.newPositionName = post ? post.name : ''

          const grade = this.gradeList.find(g => g.id === this.transferForm.newGradeId)
          this.transferForm.newGradeName = grade ? grade.name : ''

          // 设置部门名称
          const dept = this.departmentList.find(d => d.id === this.transferForm.newDepartmentId)
          this.transferForm.newDepartmentName = dept ? dept.name : ''

          // 设置调动前信息（从当前员工信息中获取）
          this.transferForm.originalDepartmentName = this.employee.departmentName || ''
          this.transferForm.originalPositionName = this.employee.positionName || ''
          this.transferForm.originalGradeName = this.employee.gradeName || ''
          this.transferForm.originalJobTitle = this.employee.positionName || ''
          this.transferForm.originalCompanyName = this.employee.companyName || ''

          await createTransfer(this.transferForm)
          this.$message.success('发起调动成功')
          this.transferDialogVisible = false
          // 刷新员工详情
          this.loadEmployeeDetail()
        } catch (error) {
          console.error('发起调动失败:', error)
          this.$message.error(error.message || '发起调动失败')
        } finally {
          this.transferLoading = false
        }
      })
    },

    // 打印
    handlePrint() {
      window.print()
    },

    // 编辑
    handleEdit() {
      this.editForm = {
        name: this.employee.name,
        phone: this.employee.phone,
        email: this.employee.email,
        idNumber: this.employee.idNumber,
        birthDate: this.employee.birthDate,
        gender: this.employee.gender
      }
      this.editDialogVisible = true
    },

    // 删除
    handleDelete() {
      this.$confirm('确定要删除该员工档案吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteEmployee(this.employeeId)
          this.$message.success('删除成功')
          this.$router.push('/employee/profile')
        } catch (error) {
          this.$message.error('删除失败')
        }
      }).catch(() => {})
    },

    // 保存
    async handleSave() {
      try {
        const submitData = {
          userId: this.employeeId,
          name: this.editForm.name,
          phone: this.editForm.phone,
          email: this.editForm.email,
          idNumber: this.editForm.idNumber,
          birthDate: this.editForm.birthDate,
          gender: this.editForm.gender
        }
        
        await updateEmployee(submitData)
        this.$message.success('保存成功')
        this.editDialogVisible = false
        this.loadEmployeeDetail()
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败：' + (error.message || '未知错误'))
      }
    },

    // 返回
    handleBack() {
      this.$router.push('/employee/profile')
    }
  }
}
</script>

<style lang="scss" scoped>
.employee-detail-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 84px);
}

// 顶部员工信息栏
.employee-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 20px 24px;
  border-radius: 4px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);

  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;

    .header-avatar {
      border: 2px solid #e8eaed;
    }

    .header-info {
      .header-name {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 8px;

        .name {
          font-size: 20px;
          font-weight: 600;
          color: #303133;
        }

        .status-tag {
          font-size: 12px;
        }
      }

      .header-meta {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        color: #606266;

        .meta-divider {
          color: #c0c4cc;
        }
      }
    }
  }

  .header-right {
    display: flex;
    gap: 8px;

    .danger-item {
      color: #f56c6c;
    }
  }
}

// Tabs 标签页
.detail-tabs {
  background: #fff;
  padding: 0 24px;
  border-radius: 4px 4px 0 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);

  ::v-deep .el-tabs__header {
    margin-bottom: 0;
  }

  ::v-deep .el-tabs__item {
    i {
      margin-right: 6px;
    }
  }
}

// 内容区
.tab-content {
  background: #fff;
  padding: 24px;
  border-radius: 0 0 4px 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

// 信息区块
.info-section {
  margin-bottom: 32px;

  &:last-child {
    margin-bottom: 0;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e8eaed;

    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin: 0;
    }
  }

  .info-grid {
    .info-row {
      display: flex;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #f5f7fa;

      &:last-child {
        border-bottom: none;
      }

      .info-label {
        width: 100px;
        font-size: 14px;
        color: #909399;
        flex-shrink: 0;
      }

      .info-value {
        flex: 1;
        font-size: 14px;
        color: #303133;
      }
    }
  }
}

// 占位符
.tab-placeholder {
  background: #fff;
  padding: 60px 24px;
  border-radius: 0 0 4px 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

// 编辑表单
.edit-form {
  max-height: 60vh;
  overflow-y: auto;
}

// 响应式设计
@media (max-width: 768px) {
  .employee-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;

    .header-right {
      width: 100%;
      flex-wrap: wrap;
    }
  }

  .info-grid {
    .el-col {
      margin-bottom: 12px;
    }
  }
}
</style>
