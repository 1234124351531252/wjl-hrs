<template>
  <div class="employee-detail-container">
    <!-- 返回按钮 -->
    <div class="back-button-bar">
      <el-button icon="el-icon-arrow-left" size="small" @click="handleBack">返回员工档案</el-button>
    </div>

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
        <el-button size="small" icon="el-icon-share" @click="handleInitiate">发起调动</el-button>
        <el-button size="small" icon="el-icon-printer" v-print="'#NbAllPage'">打印员工档案</el-button>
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
      <el-tab-pane name="certificate">
        <span slot="label">
          <i class="el-icon-medal"></i>
          专业证书
        </span>
      </el-tab-pane>
    </el-tabs>

    <!-- 基本信息内容 -->
    <div v-show="activeTab === 'basic'" class="tab-content" id="NbAllPage">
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
              <span class="info-label">入职时间</span>
              <span class="info-value">{{ employee.entryDate || '-' }}</span>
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

    <!-- 教育经历内容 -->
    <div v-show="activeTab === 'education'" class="tab-content" id="NbAllPage">
      <div class="education-section">
        <div class="section-header">
          <h3 class="section-title">教育经历</h3>
          <el-button type="primary" size="small" icon="el-icon-plus" @click="handleAddEducation">
            新增
          </el-button>
        </div>
        
        <el-table
          :data="educationList"
          stripe
          style="width: 100%"
          :header-cell-style="{background: '#f5f7fa', color: '#606266'}"
        >
          <el-table-column
            label="教育经历"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              教育经历 {{ scope.$index + 1 }}
            </template>
          </el-table-column>
          <el-table-column
            prop="educationLevel"
            label="学历"
            width="100"
            align="center"
          ></el-table-column>
          <el-table-column
            label="时间"
            width="260"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.row.startDate }} ~ {{ scope.row.endDate }}
            </template>
          </el-table-column>
          <el-table-column
            prop="school"
            label="学校"
            width="150"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="major"
            label="专业"
            min-width="150"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="degree"
            label="学位"
            width="120"
            align="center"
          ></el-table-column>
          <el-table-column
            label="证明附件"
            width="150"
            align="center"
          >
            <template slot-scope="scope">
              <div v-if="scope.row.attachmentUrl" class="attachment-actions">
                <el-button 
                  type="text" 
                  size="small" 
                  icon="el-icon-download"
                  @click="handleDownloadAttachment(scope.row.attachmentUrl, scope.row.school + '_证明')"
                >
                  下载
                </el-button>
              </div>
              <span v-else style="color: #909399;">-</span>
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            width="150"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-edit"
                @click="handleEditEducationItem(scope.row, scope.$index)"
              >
                编辑
              </el-button>
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-delete"
                style="color: #f56c6c;"
                @click="handleDeleteEducation(scope.row.id, scope.$index)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        
        <el-empty v-if="educationList.length === 0" description="暂无教育经历"></el-empty>
      </div>
    </div>

    <!-- 工作经历内容 -->
    <div v-show="activeTab === 'work'" class="tab-content">
      <div class="work-experience-section">
        <div class="section-header">
          <h3 class="section-title">工作经历</h3>
          <el-button type="primary" size="small" icon="el-icon-plus" @click="handleAddWork">
            新增
          </el-button>
        </div>
        
        <el-table
          :data="workExperienceList"
          stripe
          style="width: 100%"
          :header-cell-style="{background: '#f5f7fa', color: '#606266'}"
        >
          <el-table-column
            label="工作经历"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              工作经历 {{ scope.$index + 1 }}
            </template>
          </el-table-column>
          <el-table-column
            label="时间"
            width="260"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.row.startDate }} ~ {{ scope.row.endDate || '至今' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="company"
            label="公司"
            width="200"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="position"
            label="职位"
            width="150"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="department"
            label="部门"
            width="150"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="description"
            label="工作描述"
            min-width="200"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            label="操作"
            width="150"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-edit"
                @click="handleEditWorkItem(scope.row, scope.$index)"
              >
                编辑
              </el-button>
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-delete"
                style="color: #f56c6c;"
                @click="handleDeleteWork(scope.row.id, scope.$index)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        
        <el-empty v-if="workExperienceList.length === 0" description="暂无工作经历"></el-empty>
      </div>
    </div>

    <!-- 家庭成员内容 -->
    <div v-show="activeTab === 'family'" class="tab-content">
      <div class="family-section">
        <div class="section-header">
          <h3 class="section-title">家庭成员</h3>
          <el-button type="primary" size="small" icon="el-icon-plus" @click="handleAddFamily">
            新增
          </el-button>
        </div>
        
        <el-table
          :data="familyList"
          stripe
          style="width: 100%"
          :header-cell-style="{background: '#f5f7fa', color: '#606266'}"
        >
          <el-table-column
            label="序号"
            width="80"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.$index + 1 }}
            </template>
          </el-table-column>
          <el-table-column
            prop="relationship"
            label="关系"
            width="120"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="name"
            label="姓名"
            width="120"
            align="center"
          ></el-table-column>
          <el-table-column
            label="性别"
            width="80"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.row.gender === 1 ? '男' : scope.row.gender === 2 ? '女' : '-' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="birthDate"
            label="出生日期"
            width="120"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="phone"
            label="联系电话"
            width="130"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="company"
            label="工作单位"
            min-width="150"
            align="center"
          ></el-table-column>
          <el-table-column
            label="紧急联系人"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <el-tag :type="scope.row.isEmergencyContact === 1 ? 'success' : 'info'" size="small">
                {{ scope.row.isEmergencyContact === 1 ? '是' : '否' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            width="150"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-edit"
                @click="handleEditFamilyItem(scope.row, scope.$index)"
              >
                编辑
              </el-button>
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-delete"
                style="color: #f56c6c;"
                @click="handleDeleteFamily(scope.row.id, scope.$index)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        
        <el-empty v-if="familyList.length === 0" description="暂无家庭成员"></el-empty>
      </div>
    </div>

    <!-- 专业证书内容 -->
    <div v-show="activeTab === 'certificate'" class="tab-content">
      <div class="certificate-section">
        <div class="section-header">
          <h3 class="section-title">专业证书</h3>
          <el-button type="primary" size="small" icon="el-icon-plus" @click="handleAddCertificate">
            新增
          </el-button>
        </div>
        
        <el-table
          :data="certificateList"
          stripe
          style="width: 100%"
          :header-cell-style="{background: '#f5f7fa', color: '#606266'}"
        >
          <el-table-column
            label="序号"
            width="80"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.$index + 1 }}
            </template>
          </el-table-column>
          <el-table-column
            prop="certificateName"
            label="证书名称"
            width="200"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="certificateNo"
            label="证书编号"
            width="180"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="certificateType"
            label="证书类型"
            width="150"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="issueAuthority"
            label="发证机关"
            width="200"
            align="center"
          ></el-table-column>
          <el-table-column
            label="获得时间"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.row.issueDate }}
            </template>
          </el-table-column>
          <el-table-column
            label="有效期至"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.row.expiryDate || '长期' }}
            </template>
          </el-table-column>
          <el-table-column
            prop="status"
            label="状态"
            width="100"
            align="center"
          >
            <template slot-scope="scope">
              <el-tag :type="scope.row.status === '有效' ? 'success' : 'info'" size="small">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column
              label="证明附件"
              width="150"
              align="center"
          >
            <template slot-scope="scope">
              <div v-if="scope.row.attachmentUrl" class="attachment-actions">
                <el-button
                    type="text"
                    size="small"
                    icon="el-icon-download"
                    @click="handleDownloadAttachment(scope.row.attachmentUrl, scope.row.school + '_证明')"
                >
                  下载
                </el-button>
              </div>
              <span v-else style="color: #909399;">-</span>
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            width="150"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-edit"
                @click="handleEditCertificateItem(scope.row, scope.$index)"
              >
                编辑
              </el-button>
              <el-button 
                type="text" 
                size="small" 
                icon="el-icon-delete"
                style="color: #f56c6c;"
                @click="handleDeleteCertificate(scope.row.id, scope.$index)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        
        <el-empty v-if="certificateList.length === 0" description="暂无专业证书"></el-empty>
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
      width="900px"
      :close-on-click-modal="false"
    >
      <el-form :model="editForm" label-width="120px" class="edit-form">
        <!-- 个人信息 -->
        <div class="form-section">
          <h4 class="section-title">个人信息</h4>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="姓名">
                <el-input v-model="editForm.name" placeholder="请输入姓名" />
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
            <el-col :span="12">
              <el-form-item label="民族">
                <el-input v-model="editForm.nation" placeholder="请输入民族" />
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
              <el-form-item label="婚姻状况">
                <el-select v-model="editForm.maritalStatus" placeholder="请选择" style="width: 100%;">
                  <el-option label="未婚" value="未婚"></el-option>
                  <el-option label="已婚" value="已婚"></el-option>
                  <el-option label="离异" value="离异"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="国籍">
                <el-input v-model="editForm.nationality" placeholder="请输入国籍" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="籍贯">
                <el-input v-model="editForm.nativePlace" placeholder="请输入籍贯" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="户口性质">
                <el-select v-model="editForm.householdType" placeholder="请选择" style="width: 100%;">
                  <el-option label="城镇户口" value="城镇户口"></el-option>
                  <el-option label="农村户口" value="农村户口"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="户口所在地">
                <el-input v-model="editForm.householdLocation" placeholder="请输入户口所在地" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="身份证号">
                <el-input v-model="editForm.idNumber" placeholder="请输入身份证号" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 联系信息 -->
        <div class="form-section">
          <h4 class="section-title">联系信息</h4>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="手机号">
                <el-input v-model="editForm.phone" placeholder="请输入手机号" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="邮箱">
                <el-input v-model="editForm.email" placeholder="请输入邮箱" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="QQ">
                <el-input v-model="editForm.qq" placeholder="请输入QQ号" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="现居住地">
                <el-input v-model="editForm.currentAddress" placeholder="请输入现居住地" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="家庭住址">
                <el-input v-model="editForm.homeAddress" placeholder="请输入家庭住址" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <!-- 任职信息 -->
        <div class="form-section">
          <h4 class="section-title">任职信息</h4>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="工号">
                <el-input v-model="editForm.employeeNo" placeholder="请输入工号" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="入职日期">
                <el-date-picker
                  v-model="editForm.entryDate"
                  type="date"
                  placeholder="选择日期"
                  value-format="yyyy-MM-dd"
                  style="width: 100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="工作性质">
                <el-select v-model="editForm.workNature" placeholder="请选择" style="width: 100%;">
                  <el-option label="正式" value="1"></el-option>
                  <el-option label="外包" value="2"></el-option>
                  <el-option label="实习生" value="3"></el-option>
                </el-select>
              </el-form-item>
            </el-col>


            <el-col :span="12">
              <el-form-item label="离职日期">
                <el-date-picker
                  v-model="editForm.resignationDate"
                  type="date"
                  placeholder="选择日期"
                  value-format="yyyy-MM-dd"
                  style="width: 100%;"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="工作地点">
                <el-input v-model="editForm.workLocation" placeholder="请输入工作地点" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <div slot="footer">
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </el-dialog>

    <!-- 教育经历编辑对话框 -->
    <el-dialog
      :title="currentEditIndex === -1 ? '新增教育经历' : '编辑教育经历'"
      :visible.sync="educationDialogVisible"
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form :model="editEducationForm" label-width="120px" ref="educationForm">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学历" required>
              <el-select v-model="editEducationForm.educationLevel" placeholder="请选择" style="width: 100%;">
                <el-option label="高中" value="高中"></el-option>
                <el-option label="大专" value="大专"></el-option>
                <el-option label="本科" value="本科"></el-option>
                <el-option label="硕士" value="硕士"></el-option>
                <el-option label="博士" value="博士"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学位">
              <el-input v-model="editEducationForm.degree" placeholder="如：学士学位" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开始时间" required>
              <el-date-picker
                v-model="editEducationForm.startDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结束时间">
              <el-date-picker
                v-model="editEducationForm.endDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学校" required>
              <el-input v-model="editEducationForm.school" placeholder="请输入学校名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="专业">
              <el-input v-model="editEducationForm.major" placeholder="请输入专业" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="证明附件">
              <el-upload
                ref="educationUpload"
                :action="uploadUrl"
                :headers="uploadHeaders"
                :data="{ userId: employeeId }"
                :file-list="educationFileList"
                :on-change="handleEducationFileChange"
                :on-remove="handleEducationFileRemove"
                :before-upload="beforeEducationUpload"
                :auto-upload="false"
                :limit="3"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              >
                <el-button size="small" type="primary" icon="el-icon-upload2">选择文件</el-button>
                <div slot="tip" class="el-upload__tip">
                  支持上传PDF、图片、Word文档，单个文件不超过10MB，最多3个文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="educationDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveEducation">保存</el-button>
      </div>
    </el-dialog>

    <!-- 工作经历编辑对话框 -->
    <el-dialog
      :title="currentWorkIndex === -1 ? '新增工作经历' : '编辑工作经历'"
      :visible.sync="workDialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form :model="editWorkForm" label-width="120px" ref="workForm">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="开始时间" required>
              <el-date-picker
                v-model="editWorkForm.startDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否在职">
              <el-checkbox v-model="editWorkForm.isCurrent" :true-label="1" :false-label="0">当前在职</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结束时间">
              <el-date-picker
                v-model="editWorkForm.endDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
                :disabled="editWorkForm.isCurrent === 1"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公司名称" required>
              <el-input v-model="editWorkForm.company" placeholder="请输入公司名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="部门">
              <el-input v-model="editWorkForm.department" placeholder="请输入部门" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="职位">
              <el-input v-model="editWorkForm.position" placeholder="请输入职位" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="工作地点">
              <el-input v-model="editWorkForm.workLocation" placeholder="请输入工作地点" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="工作描述">
              <el-input type="textarea" v-model="editWorkForm.description" :rows="3" placeholder="请输入工作描述" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="离职原因">
              <el-input type="textarea" v-model="editWorkForm.resignationReason" :rows="2" placeholder="请输入离职原因" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="workDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveWork">保存</el-button>
      </div>
    </el-dialog>

    <!-- 家庭成员编辑对话框 -->
    <el-dialog
      :title="currentFamilyIndex === -1 ? '新增家庭成员' : '编辑家庭成员'"
      :visible.sync="familyDialogVisible"
      width="750px"
      :close-on-click-modal="false"
    >
      <el-form :model="editFamilyForm" label-width="120px" ref="familyForm">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="关系" required>
              <el-select v-model="editFamilyForm.relationship" placeholder="请选择" style="width: 100%;">
                <el-option label="父亲" value="父亲"></el-option>
                <el-option label="母亲" value="母亲"></el-option>
                <el-option label="配偶" value="配偶"></el-option>
                <el-option label="子女" value="子女"></el-option>
                <el-option label="兄弟姐妹" value="兄弟姐妹"></el-option>
                <el-option label="其他" value="其他"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" required>
              <el-input v-model="editFamilyForm.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-radio-group v-model="editFamilyForm.gender">
                <el-radio :label="1">男</el-radio>
                <el-radio :label="2">女</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期">
              <el-date-picker
                v-model="editFamilyForm.birthDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="职业">
              <el-input v-model="editFamilyForm.occupation" placeholder="请输入职业" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="工作单位">
              <el-input v-model="editFamilyForm.company" placeholder="请输入工作单位" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话">
              <el-input v-model="editFamilyForm.phone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="familyDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveFamily">保存</el-button>
      </div>
    </el-dialog>

    <!-- 专业证书编辑对话框 -->
    <el-dialog
      :title="currentCertificateIndex === -1 ? '新增专业证书' : '编辑专业证书'"
      :visible.sync="certificateDialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <el-form :model="editCertificateForm" label-width="120px" ref="certificateForm">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="证书名称" required>
              <el-input v-model="editCertificateForm.certificateName" placeholder="请输入证书名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="证书编号" required>
              <el-input v-model="editCertificateForm.certificateNo" placeholder="请输入证书编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="证书类型">
              <el-input v-model="editCertificateForm.certificateType" placeholder="如：职业资格证书" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发证机关">
              <el-input v-model="editCertificateForm.issueAuthority" placeholder="请输入发证机关" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发证日期" required>
              <el-date-picker
                v-model="editCertificateForm.issueDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="有效期至">
              <el-date-picker
                v-model="editCertificateForm.expiryDate"
                type="date"
                placeholder="选择日期"
                value-format="yyyy-MM-dd"
                style="width: 100%;"
                :disabled="editCertificateForm.isLongTerm === 1"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="长期有效">
              <el-checkbox v-model="editCertificateForm.isLongTerm" :true-label="1" :false-label="0">长期有效</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态">
              <el-select v-model="editCertificateForm.status" placeholder="请选择" style="width: 100%;">
                <el-option label="有效" value="有效"></el-option>
                <el-option label="已过期" value="已过期"></el-option>
                <el-option label="待审核" value="待审核"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="证书附件">
              <el-upload
                ref="certificateUpload"
                :action="uploadUrl"
                :headers="uploadHeaders"
                :data="{ userId: employeeId }"
                :file-list="certificateFileList"
                :on-change="handleCertificateFileChange"
                :on-remove="handleCertificateFileRemove"
                :before-upload="beforeCertificateUpload"
                :auto-upload="false"
                :limit="3"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              >
                <el-button size="small" type="primary" icon="el-icon-upload2">选择文件</el-button>
                <div slot="tip" class="el-upload__tip">
                  支持上传PDF、图片、Word文档，单个文件不超过10MB，最多3个文件
                </div>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer">
        <el-button @click="certificateDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveCertificate">保存</el-button>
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
import { 
  getEmployeeById, 
  updateEmployee, 
  deleteEmployee,
  getEducationList,
  createEducation,
  updateEducation,
  deleteEducation,
  getWorkExperienceList,
  createWorkExperience,
  updateWorkExperience,
  deleteWorkExperience,
  getFamilyList,
  createFamily,
  updateFamily,
  deleteFamily,
  getCertificateList,
  createCertificate,
  updateCertificate,
  deleteCertificate
} from '@/api/employee'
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
        englishName: '',
        phone: '',
        email: '',
        wechat: '',
        qq: '',
        idNumber: '',
        birthDate: '',
        gender: 0,
        nation: '',
        maritalStatus: '',
        nationality: '',
        nativePlace: '',
        householdType: '',
        householdLocation: '',
        currentAddress: '',
        homeAddress: '',
        employeeNo: '',
        workNature: '',
        resignationDate: '',
        workLocation: '',
        entryDate: ''
      },
      // 教育经历数据
      educationList: [

      ],
      // 工作经历数据
      workExperienceList: [

      ],
      // 家庭成员数据
      familyList: [

      ],
      // 专业证书数据
      certificateList: [

      ],
      printObject: {
        id: 'NBAllPage',
        popTitle: '配置页眉标题', // 打印配置页上方的标题
        extraHead: '打印', // 最上方的头部文字，附加在head标签上的额外标签，使用逗号分割
        preview: true, // 是否启动预览模式，默认是false
        previewTitle: '预览的标题', // 打印预览的标题
        previewPrintBtnLabel: '预览结束，开始打印', // 打印预览的标题下方的按钮文本，点击可进入打印
        zIndex: 20002, // 预览窗口的z-index，默认是20002，最好比默认值更高
        previewBeforeOpenCallback () {
          console.log('正在加载预览窗口！');
          console.log(that.msg, this)
        }, // 预览窗口打开之前的callback
        previewOpenCallback () {
          console.log('已经加载完预览窗口，预览打开了！')
        }, // 预览窗口打开时的callback
        beforeOpenCallback () {
          console.log('开始打印之前！')
        }, // 开始打印之前的callback
        openCallback () {
          console.log('执行打印了！')
        }, // 调用打印时的callback
        closeCallback () {
          console.log('关闭了打印工具！')
        }, // 关闭打印的callback(无法区分确认or取消)
        clickMounted () {
          console.log('点击v-print绑定的按钮了！')
        },
        // url: 'http://localhost:8080/', // 打印指定的URL，确保同源策略相同
        // asyncUrl (reslove) {
        //   setTimeout(() => {
        //     reslove('http://localhost:8080/')
        //   }, 2000)
        // },
      },
      // 当前编辑的索引（-1表示新增）
      currentEditIndex: -1,
      currentWorkIndex: -1,
      currentFamilyIndex: -1,
      currentCertificateIndex: -1,
      // 教育经历编辑对话框
      educationDialogVisible: false,
      editEducationForm: {
        id: null,
        educationLevel: '',
        degree: '',
        startDate: '',
        endDate: '',
        school: '',
        major: '',
        educationType: '全日制',
        gpa: null,
        rank: '',
        remark: '',
        attachmentUrl: '',
        attachmentName: ''
      },
      // 教育经历附件列表
      educationFileList: [],
      // 上传配置
      uploadUrl: process.env.VUE_APP_BASE_API + '/user/file/upload/attachment',
      uploadHeaders: {
        'authentication': localStorage.getItem('token') || ''
      },
      // 工作经历编辑对话框
      workDialogVisible: false,
      editWorkForm: {
        id: null,
        startDate: '',
        endDate: '',
        isCurrent: 0,
        company: '',
        department: '',
        position: '',
        workLocation: '',
        description: '',
        resignationReason: '',
        remark: ''
      },
      // 家庭成员编辑对话框
      familyDialogVisible: false,
      editFamilyForm: {
        id: null,
        relationship: '',
        name: '',
        gender: 1,
        birthDate: '',
        occupation: '',
        company: '',
        phone: '',
        isEmergencyContact: 0,
        remark: ''
      },
      // 专业证书编辑对话框
      certificateDialogVisible: false,
      editCertificateForm: {
        id: null,
        certificateName: '',
        certificateNo: '',
        certificateType: '',
        issueAuthority: '',
        issueDate: '',
        expiryDate: '',
        isLongTerm: 0,
        status: '有效',
        level: '',
        score: '',
        remark: '',
        attachmentUrl: '',
        attachmentName: ''
      },
      // 发起调动对话框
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
      this.loadEducationList()
      this.loadWorkExperienceList()
      this.loadFamilyList()
      this.loadCertificateList()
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
            nation: data.nation || '',
            politicalStatus: data.politicalStatus || '群众',
            birthDate: data.birthDate || '',
            maritalStatus: data.maritalStatus || '',
            nationality: data.nationality || '',
            nativePlace: data.nativePlace || '',
            householdType: data.householdType || '',
            householdLocation: data.householdLocation || '',
            // 任职信息
            gradeName: data.gradeName || '',
            workNature: data.workNature,
            entryDate: data.entryDate || '',
            probationPeriod: data.probationPeriod || '',
            regularDate: data.regularDate || '',
            resignationDate: data.resignationDate || '',
            workLocation: data.workLocation || '',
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
        '1': '群众',
        '2': '团员',
        '3': '党员',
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
      
      // 尝试从下拉列表中查找并填充原信息的ID
      this.$nextTick(() => {
        // 查找原部门ID
        if (this.employee.departmentName && this.departmentList.length > 0) {
          const dept = this.departmentList.find(d => d.name === this.employee.departmentName)
          if (dept) {
            this.transferForm.originalDepartmentId = dept.id
          }
        }
        
        // 查找原岗位ID
        if (this.employee.positionName && this.postList.length > 0) {
          const post = this.postList.find(p => p.name === this.employee.positionName)
          if (post) {
            this.transferForm.originalPositionId = post.id
          }
        }
        
        // 查找原职级ID
        if (this.employee.gradeName && this.gradeList.length > 0) {
          const grade = this.gradeList.find(g => g.name === this.employee.gradeName)
          if (grade) {
            this.transferForm.originalGradeId = grade.id
          }
        }
      })
      
      // 重置表单验证状态
      if (this.$refs.transferForm) {
        this.$refs.transferForm.clearValidate()
      }
    },

    // 加载部门列表
    async loadDepartmentList() {
      try {
        const res = await getDepartmentList()
        this.departmentList = res.data || []
      } catch (error) {
        console.error('加载部门列表失败', error)
        this.$message.error('加载部门列表失败')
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
        this.$message.error('加载岗位列表失败')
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
        this.$message.error('加载职级列表失败')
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
        if (!valid) {
          this.$message.warning('请填写完整的调动信息')
          return
        }

        this.transferLoading = true
        try {
          // 自动填充岗位和职级名称
          const post = this.postList.find(p => p.id === this.transferForm.newPositionId)
          this.transferForm.newPositionName = post ? post.name : ''

          const grade = this.gradeList.find(g => g.id === this.transferForm.newGradeId)
          this.transferForm.newGradeName = grade ? grade.name : ''

          // 自动填充部门名称（如果未设置）
          if (!this.transferForm.newDepartmentName) {
            const dept = this.departmentList.find(d => d.id === this.transferForm.newDepartmentId)
            this.transferForm.newDepartmentName = dept ? dept.name : ''
          }

          // 如果没有填写调动职务，默认使用岗位名称
          if (!this.transferForm.newJobTitle) {
            this.transferForm.newJobTitle = this.transferForm.newPositionName
          }

          // 自动填充调动前的ID字段（从当前员工信息中获取）
          // 注意：这里假设employee对象中有对应的ID字段，如果没有需要从后端获取
          // 如果employee中没有这些ID，可以暂时留空，后端会根据名称或其他逻辑处理
          
          // 打印提交数据用于调试
          console.log('提交调动数据:', this.transferForm)

          // 调用API提交
          await createTransfer(this.transferForm)

          // 成功提示
          this.$message.success('发起调动成功')

          // 关闭对话框
          this.transferDialogVisible = false

          // 刷新员工详情
          this.loadEmployeeDetail()
        } catch (error) {
          console.error('发起调动失败:', error)
          this.$message.error(error.message || '发起调动失败，请稍后重试')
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
        englishName: this.employee.englishName || '',
        phone: this.employee.phone,
        email: this.employee.email || '',
        wechat: this.employee.wechat || '',
        qq: this.employee.qq || '',
        idNumber: this.employee.idNumber || '',
        birthDate: this.employee.birthDate || '',
        gender: this.employee.gender,
        nation: this.employee.nation || '',
        maritalStatus: this.employee.maritalStatus || '',
        nationality: this.employee.nationality || '',
        nativePlace: this.employee.nativePlace || '',
        householdType: this.employee.householdType || '',
        householdLocation: this.employee.householdLocation || '',
        currentAddress: this.employee.currentAddress || '',
        homeAddress: this.employee.homeAddress || '',
        // 任职信息
        employeeNo: this.employee.employeeNo || '',
        entryDate: this.employee.entryDate || '',
        workNature: this.employee.workNature || '',
        probationPeriod: this.employee.probationPeriod || '',
        regularDate: this.employee.regularDate || '',
        resignationDate: this.employee.resignationDate || '',
        workLocation: this.employee.workLocation || ''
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
          // 个人信息
          name: this.editForm.name,
          englishName: this.editForm.englishName,
          phone: this.editForm.phone,
          email: this.editForm.email,
          wechat: this.editForm.wechat,
          qq: this.editForm.qq,
          idNumber: this.editForm.idNumber,
          birthDate: this.editForm.birthDate,
          gender: this.editForm.gender,
          nation: this.editForm.nation,
          maritalStatus: this.editForm.maritalStatus,
          nationality: this.editForm.nationality,
          nativePlace: this.editForm.nativePlace,
          householdType: this.editForm.householdType,
          householdLocation: this.editForm.householdLocation,
          currentAddress: this.editForm.currentAddress,
          homeAddress: this.editForm.homeAddress,
          // 任职信息
          employeeNo: this.editForm.employeeNo,
          entryDate: this.editForm.entryDate,
          workNature: this.editForm.workNature,
          probationPeriod: this.editForm.probationPeriod,
          regularDate: this.editForm.regularDate,
          resignationDate: this.editForm.resignationDate,
          workLocation: this.editForm.workLocation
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
    },

    // 加载教育经历列表
    async loadEducationList() {
      try {
        const res = await getEducationList(this.employeeId)
        if (res.code === 1) {
          this.educationList = res.data || []
          console.log('教育经历数据:', this.educationList)
        }
      } catch (error) {
        console.error('加载教育经历失败:', error)
      }
    },

    // 加载工作经历列表
    async loadWorkExperienceList() {
      try {
        const res = await getWorkExperienceList(this.employeeId)
        if (res.code === 1) {
          this.workExperienceList = res.data || []
          console.log('工作经历数据:', this.workExperienceList)
        }
      } catch (error) {
        console.error('加载工作经历失败:', error)
      }
    },

    // 加载家庭成员列表
    async loadFamilyList() {
      try {
        const res = await getFamilyList(this.employeeId)
        if (res.code === 1) {
          this.familyList = res.data || []
          console.log('家庭成员数据:', this.familyList)
        }
      } catch (error) {
        console.error('加载家庭成员失败:', error)
      }
    },

    // 加载专业证书列表
    async loadCertificateList() {
      try {
        const res = await getCertificateList(this.employeeId)
        if (res.code === 1) {
          this.certificateList = res.data || []
          console.log('专业证书数据:', this.certificateList)
        }
      } catch (error) {
        console.error('加载专业证书失败:', error)
      }
    },

    // 新增教育经历
    handleAddEducation() {
      this.currentEditIndex = -1
      this.editEducationForm = {
        id: null,
        educationLevel: '',
        degree: '',
        startDate: '',
        endDate: '',
        school: '',
        major: '',
        educationType: '全日制',
        gpa: null,
        rank: '',
        remark: ''
      }
      this.educationDialogVisible = true
    },

    // 编辑教育经历（表格行）
    handleEditEducationItem(row, index) {
      this.currentEditIndex = index
      this.editEducationForm = {
        id: row.id,
        educationLevel: row.educationLevel || '',
        degree: row.degree || '',
        startDate: row.startDate || '',
        endDate: row.endDate || '',
        school: row.school || '',
        major: row.major || '',
        educationType: row.educationType || '全日制',
        gpa: row.gpa || null,
        rank: row.rank || '',
        remark: row.remark || '',
        attachmentUrl: row.attachmentUrl || '',
        attachmentName: row.attachmentName || ''
      }
      // 如果有附件，初始化文件列表
      if (row.attachmentUrl && row.attachmentName) {
        this.educationFileList = [{
          name: row.attachmentName,
          url: row.attachmentUrl
        }]
      } else {
        this.educationFileList = []
      }
      this.educationDialogVisible = true
    },

    // 删除教育经历
    handleDeleteEducation(id, index) {
      this.$confirm('确定要删除该教育经历吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteEducation(id)
          this.$message.success('删除成功')
          // 从列表中移除
          this.educationList.splice(index, 1)
        } catch (error) {
          console.error('删除失败:', error)
          this.$message.error('删除失败：' + (error.message || '未知错误'))
        }
      }).catch(() => {})
    },

    // 教育经历附件上传前验证
    beforeEducationUpload(file) {
      const isLt10M = file.size / 1024 / 1024 < 10
      if (!isLt10M) {
        this.$message.error('上传文件大小不能超过 10MB!')
      }
      return isLt10M
    },

    // 教育经历文件改变
    handleEducationFileChange(file, fileList) {
      this.educationFileList = fileList
    },

    // 教育经历文件移除
    handleEducationFileRemove(file, fileList) {
      this.educationFileList = fileList
    },

    // 上传教育经历附件
    async uploadEducationAttachments() {
      if (this.educationFileList.length === 0) {
        return null
      }

      const uploadedFiles = []
      
      // 逐个上传文件
      for (const fileItem of this.educationFileList) {
        const file = fileItem.raw || fileItem
        
        const formData = new FormData()
        formData.append('attachment', file)

        try {
          const response = await request({
            url: '/user/file/upload/attachment',
            method: 'post',
            data: formData,
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          })
          
          if (response.code === 1) {
            uploadedFiles.push(response.data)
          } else {
            throw new Error(response.msg || '上传失败')
          }
        } catch (error) {
          console.error('上传附件失败:', error)
          throw error
        }
      }
      
      return uploadedFiles
    },

    // 保存教育经历
    async handleSaveEducation() {
      try {
        // 验证必填字段
        if (!this.editEducationForm.educationLevel || !this.editEducationForm.school || !this.editEducationForm.startDate) {
          this.$message.warning('请填写必填字段（学历、学校、开始时间）')
          return
        }

        // 先上传附件（如果有）
        let attachmentInfo = null
        if (this.educationFileList.length > 0) {
          this.$message.info('正在上传附件...')
          try {
            attachmentInfo = await this.uploadEducationAttachments()
          } catch (uploadError) {
            this.$message.error('附件上传失败：' + (uploadError.message || '未知错误'))
            return
          }
        }

        const submitData = {
          ...this.editEducationForm,
          userId: this.employeeId,
          employeeProfileId: this.employeeId
        }

        // 如果有上传的附件，添加到提交数据中
        if (attachmentInfo && attachmentInfo.length > 0) {
          submitData.attachmentUrl = attachmentInfo[0].url
          submitData.attachmentName = attachmentInfo[0].filename || attachmentInfo[0].fileName
        }

        if (this.currentEditIndex === -1) {
          // 新增
          await createEducation(submitData)
          this.$message.success('新增成功')
        } else {
          // 修改
          await updateEducation(submitData)
          this.$message.success('更新成功')
        }

        this.educationDialogVisible = false
        this.educationFileList = [] // 清空文件列表
        this.loadEducationList() // 重新加载列表
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败：' + (error.message || '未知错误'))
      }
    },

    // 新增工作经历
    handleAddWork() {
      this.currentWorkIndex = -1
      this.editWorkForm = {
        id: null,
        startDate: '',
        endDate: '',
        isCurrent: 0,
        company: '',
        department: '',
        position: '',
        workLocation: '',
        description: '',
        resignationReason: '',
        remark: ''
      }
      this.workDialogVisible = true
    },

    // 编辑工作经历（表格行）
    handleEditWorkItem(row, index) {
      this.currentWorkIndex = index
      this.editWorkForm = {
        id: row.id,
        startDate: row.startDate || '',
        endDate: row.endDate || '',
        isCurrent: row.isCurrent || 0,
        company: row.company || '',
        department: row.department || '',
        position: row.position || '',
        workLocation: row.workLocation || '',
        description: row.description || '',
        resignationReason: row.resignationReason || '',
        remark: row.remark || ''
      }
      this.workDialogVisible = true
    },

    // 删除工作经历
    handleDeleteWork(id, index) {
      this.$confirm('确定要删除该工作经历吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteWorkExperience(id)
          this.$message.success('删除成功')
          // 从列表中移除
          this.workExperienceList.splice(index, 1)
        } catch (error) {
          console.error('删除失败:', error)
          this.$message.error('删除失败：' + (error.message || '未知错误'))
        }
      }).catch(() => {})
    },

    // 保存工作经历
    async handleSaveWork() {
      try {
        // 验证必填字段
        if (!this.editWorkForm.company || !this.editWorkForm.startDate) {
          this.$message.warning('请填写必填字段（公司名称、开始时间）')
          return
        }

        // 如果是在职状态，清空结束时间
        if (this.editWorkForm.isCurrent === 1) {
          this.editWorkForm.endDate = ''
        }

        const submitData = {
          ...this.editWorkForm,
          userId: this.employeeId,
          employeeProfileId: this.employeeId
        }

        if (this.currentWorkIndex === -1) {
          // 新增
          await createWorkExperience(submitData)
          this.$message.success('新增成功')
        } else {
          // 修改
          await updateWorkExperience(submitData)
          this.$message.success('更新成功')
        }

        this.workDialogVisible = false
        this.loadWorkExperienceList() // 重新加载列表
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败：' + (error.message || '未知错误'))
      }
    },

    // 新增家庭成员
    handleAddFamily() {
      this.currentFamilyIndex = -1
      this.editFamilyForm = {
        id: null,
        relationship: '',
        name: '',
        gender: 1,
        birthDate: '',
        occupation: '',
        company: '',
        phone: '',
        isEmergencyContact: 0,
        remark: ''
      }
      this.familyDialogVisible = true
    },

    // 编辑家庭成员（表格行）
    handleEditFamilyItem(row, index) {
      this.currentFamilyIndex = index
      this.editFamilyForm = {
        id: row.id,
        relationship: row.relationship || '',
        name: row.name || '',
        gender: row.gender || 1,
        birthDate: row.birthDate || '',
        occupation: row.occupation || '',
        company: row.company || '',
        phone: row.phone || '',
        isEmergencyContact: row.isEmergencyContact || 0,
        remark: row.remark || ''
      }
      this.familyDialogVisible = true
    },

    // 删除家庭成员
    handleDeleteFamily(id, index) {
      this.$confirm('确定要删除该家庭成员吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteFamily(id)
          this.$message.success('删除成功')
          // 从列表中移除
          this.familyList.splice(index, 1)
        } catch (error) {
          console.error('删除失败:', error)
          this.$message.error('删除失败：' + (error.message || '未知错误'))
        }
      }).catch(() => {})
    },

    // 保存家庭成员
    async handleSaveFamily() {
      try {
        // 验证必填字段
        if (!this.editFamilyForm.relationship || !this.editFamilyForm.name) {
          this.$message.warning('请填写必填字段（关系、姓名）')
          return
        }

        const submitData = {
          ...this.editFamilyForm,
          userId: this.employeeId,
          employeeProfileId: this.employeeId
        }

        if (this.currentFamilyIndex === -1) {
          // 新增
          await createFamily(submitData)
          this.$message.success('新增成功')
        } else {
          // 修改
          await updateFamily(submitData)
          this.$message.success('更新成功')
        }

        this.familyDialogVisible = false
        this.loadFamilyList() // 重新加载列表
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败：' + (error.message || '未知错误'))
      }
    },

    // 新增专业证书
    handleAddCertificate() {
      this.currentCertificateIndex = -1
      this.editCertificateForm = {
        id: null,
        certificateName: '',
        certificateNo: '',
        certificateType: '',
        issueAuthority: '',
        issueDate: '',
        expiryDate: '',
        isLongTerm: 0,
        status: '有效',
        score: '',
        level: '',
        remark: ''
      }
      this.certificateDialogVisible = true
    },

    // 编辑专业证书（表格行）
    handleEditCertificateItem(row, index) {
      this.currentCertificateIndex = index
      this.editCertificateForm = {
        id: row.id,
        certificateName: row.certificateName || '',
        certificateNo: row.certificateNo || '',
        certificateType: row.certificateType || '',
        issueAuthority: row.issueAuthority || '',
        issueDate: row.issueDate || '',
        expiryDate: row.expiryDate || '',
        isLongTerm: row.isLongTerm || 0,
        status: row.status || '有效',
        score: row.score || '',
        level: row.level || '',
        remark: row.remark || '',
        attachmentUrl: row.attachmentUrl || '',
        attachmentName: row.attachmentName || ''
      }
      // 如果有附件，初始化文件列表
      if (row.attachmentUrl && row.attachmentName) {
        this.certificateFileList = [{
          name: row.attachmentName,
          url: row.attachmentUrl
        }]
      } else {
        this.certificateFileList = []
      }
      this.certificateDialogVisible = true
    },

    // 删除专业证书
    handleDeleteCertificate(id, index) {
      this.$confirm('确定要删除该专业证书吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          await deleteCertificate(id)
          this.$message.success('删除成功')
          // 从列表中移除
          this.certificateList.splice(index, 1)
        } catch (error) {
          console.error('删除失败:', error)
          this.$message.error('删除失败：' + (error.message || '未知错误'))
        }
      }).catch(() => {})
    },

    // 专业证书附件上传前验证
    beforeCertificateUpload(file) {
      const isLt10M = file.size / 1024 / 1024 < 10
      if (!isLt10M) {
        this.$message.error('上传文件大小不能超过 10MB!')
      }
      return isLt10M
    },

    // 专业证书文件改变
    handleCertificateFileChange(file, fileList) {
      this.certificateFileList = fileList
    },

    // 专业证书文件移除
    handleCertificateFileRemove(file, fileList) {
      this.certificateFileList = fileList
    },

    // 上传专业证书附件
    async uploadCertificateAttachments() {
      if (this.certificateFileList.length === 0) {
        return null
      }

      const uploadedFiles = []
      
      // 逐个上传文件
      for (const fileItem of this.certificateFileList) {
        const file = fileItem.raw || fileItem
        
        const formData = new FormData()
        formData.append('attachment', file)

        try {
          const response = await request({
            url: '/user/file/upload/attachment',
            method: 'post',
            data: formData,
            headers: {
              'Content-Type': 'multipart/form-data'
            }
          })
          
          if (response.code === 1) {
            uploadedFiles.push(response.data)
          } else {
            throw new Error(response.msg || '上传失败')
          }
        } catch (error) {
          console.error('上传附件失败:', error)
          throw error
        }
      }
      
      return uploadedFiles
    },

    // 保存专业证书
    async handleSaveCertificate() {
      try {
        // 验证必填字段
        if (!this.editCertificateForm.certificateName || !this.editCertificateForm.certificateNo || !this.editCertificateForm.issueDate) {
          this.$message.warning('请填写必填字段（证书名称、证书编号、发证日期）')
          return
        }

        // 先上传附件（如果有）
        let attachmentInfo = null
        if (this.certificateFileList.length > 0) {
          this.$message.info('正在上传附件...')
          try {
            attachmentInfo = await this.uploadCertificateAttachments()
          } catch (uploadError) {
            this.$message.error('附件上传失败：' + (uploadError.message || '未知错误'))
            return
          }
        }

        // 如果是长期有效，清空有效期
        if (this.editCertificateForm.isLongTerm === 1) {
          this.editCertificateForm.expiryDate = ''
        }

        const submitData = {
          ...this.editCertificateForm,
          userId: this.employeeId,
          employeeProfileId: this.employeeId
        }

        // 如果有上传的附件，添加到提交数据中
        if (attachmentInfo && attachmentInfo.length > 0) {
          submitData.attachmentUrl = attachmentInfo[0].url
          submitData.attachmentName = attachmentInfo[0].filename || attachmentInfo[0].fileName
        }

        if (this.currentCertificateIndex === -1) {
          // 新增
          await createCertificate(submitData)
          this.$message.success('新增成功')
        } else {
          // 修改
          await updateCertificate(submitData)
          this.$message.success('更新成功')
        }

        this.certificateDialogVisible = false
        this.certificateFileList = [] // 清空文件列表
        this.loadCertificateList() // 重新加载列表
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败：' + (error.message || '未知错误'))
      }
    },

    // 编辑工作经历
    handleEditWork() {
      this.$message.info('工作经历编辑功能开发中')
    },

    // 编辑家庭成员
    handleEditFamily() {
      this.$message.info('家庭成员编辑功能开发中')
    },

    // 编辑专业证书
    handleEditCertificate() {
      this.$message.info('专业证书编辑功能开发中')
    },

    // 预览附件
    handlePreviewAttachment(url, title) {
      if (!url) {
        this.$message.warning('暂无附件')
        return
      }

      // 打开新窗口预览附件
      window.open(url, '_blank')
    },

    // 下载附件
    handleDownloadAttachment(url, filename) {
      if (!url) {
        this.$message.warning('暂无附件')
        return
      }

      // 使用 iframe 方式下载以支持 Token 验证
      const token = localStorage.getItem('token') || ''
      
      // 构建带 token 的 URL
      const downloadUrl = url + (url.includes('?') ? '&' : '?') + 'token=' + encodeURIComponent(token)
      
      // 创建隐藏的 iframe 触发下载
      const iframe = document.createElement('iframe')
      iframe.style.display = 'none'
      iframe.src = downloadUrl
      document.body.appendChild(iframe)
      
      // 5秒后移除 iframe
      setTimeout(() => {
        document.body.removeChild(iframe)
      }, 5000)
      
      this.$message.success('开始下载...')
    }
  }
}
</script>

<style lang="scss" scoped>

.wrap-style{
  page-break-after: always;
}

.employee-detail-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 84px);
}

// 返回按钮栏
.back-button-bar {
  margin-bottom: 16px;

  .el-button {
    background: #fff;
    border: 1px solid #dcdfe6;

    &:hover {
      background: #ecf5ff;
      border-color: #c6e2ff;
      color: #409eff;
    }
  }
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

// 教育经历区块
.education-section {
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

  ::v-deep .el-table {
    border-radius: 4px;
    overflow: hidden;

    th {
      font-weight: 600;
    }

    td {
      color: #606266;
    }
  }

  // 附件操作按钮
  .attachment-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;

    .el-button {
      padding: 0;

      &:first-child {
        color: #409eff;

        &:hover {
          color: #66b1ff;
        }
      }

      &:last-child {
        color: #67c23a;

        &:hover {
          color: #85ce61;
        }
      }
    }
  }
}

// 工作经历区块
.work-experience-section {
  @extend .education-section;
}

// 家庭成员区块
.family-section {
  @extend .education-section;
}

// 专业证书区块
.certificate-section {
  @extend .education-section;
}

// 编辑表单
.edit-form {
  max-height: 60vh;
  overflow-y: auto;

  .form-section {
    margin-bottom: 24px;

    .section-title {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e4e7ed;
    }
  }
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
