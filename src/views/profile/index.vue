<template>
  <div class="profile-container">
    <div class="profile-content">
      <!-- 左侧个人信息卡片 -->
      <div class="profile-sidebar">
        <div class="user-card">
          <div class="card-header">
            <span class="header-title">个人信息</span>
          </div>
          
          <!-- 头像区域 -->
          <div class="avatar-section">
            <avatar-upload 
              v-model="userInfo.avatar"
              :size="120"
              @change="handleAvatarChange"
            />
          </div>
          
          <!-- 用户基本信息 -->
          <div class="user-basic-info">
            <h3 class="user-name">{{ userInfo.name || '-' }}</h3>
            <p class="user-position">{{ userInfo.position || '未设置职位' }}</p>
            <div class="user-meta">
              <span class="meta-item">
                <i class="el-icon-user"></i>
                {{ userInfo.genderText || '-' }}
              </span>
              <span class="meta-item">
                <i class="el-icon-phone"></i>
                {{ userInfo.phone || '-' }}
              </span>
            </div>
          </div>
          
          <!-- 快捷信息 -->
          <div class="quick-info">
            <div class="info-item">
              <span class="label"> 邮箱</span>
              <span class="value">{{ userInfo.email || '-' }}</span>
            </div>
            <div class="info-item">
              <span class="label">部门</span>
              <span class="value">{{ userInfo.departmentName || '-' }}</span>
            </div>

          </div>
        </div>

      </div>
      
      <!-- 右侧表单区域 -->
      <div class="profile-main">
        <div class="main-card">
          <div class="card-header">
            <span class="header-title">详细信息</span>
            <el-button type="primary" size="small" @click="toggleEditMode" icon="el-icon-edit">
              {{ isEditMode ? '取消编辑' : '编辑资料' }}
            </el-button>
          </div>
          
          <el-form :model="formData" label-width="120px" :disabled="!isEditMode" ref="profileForm">
            <el-row :gutter="40">
              <!-- 第一行 -->
              <el-col :span="12">
                <el-form-item label="姓名">
                  <el-input v-model="formData.name" placeholder="请输入姓名" clearable />
                </el-form-item>
              </el-col>
              
              <el-col :span="12">
                <el-form-item label="性别">
                  <el-select v-model="formData.gender" placeholder="请选择性别" style="width: 100%">
                    <el-option label="男" :value="1" />
                    <el-option label="女" :value="2" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            
            <!-- 第二行 -->
            <el-row :gutter="40">
              <el-col :span="12">
                <el-form-item label="出生日期">
                  <el-date-picker
                    v-model="formData.birthDate"
                    type="date"
                    placeholder="选择日期"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
              
              <el-col :span="12">
                <el-form-item label="手机号码">
                  <el-input v-model="formData.phone" placeholder="请输入手机号" maxlength="11" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            
            <!-- 第三行 -->
            <el-row :gutter="40">
              <el-col :span="12">
                <el-form-item label="电子邮箱">
                  <el-input v-model="formData.email" placeholder="请输入邮箱" clearable />
                </el-form-item>
              </el-col>
              
              <el-col :span="12">
                <el-form-item label="所属部门">
                  <el-select v-model="formData.departmentName" placeholder="请选择部门" style="width: 100%" filterable>
                    <el-option
                      v-for="dept in departmentList"
                      :key="dept.id"
                      :label="dept.name"
                      :value="dept.id"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            
            <!-- 第四行 -->
            <el-row :gutter="40">
              <el-col :span="12">
                <el-form-item label="职位">
                  <el-input v-model="formData.position" placeholder="请输入职位" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="员工状态">
                  <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
                    <el-option label="在职" :value="1" />
                    <el-option label="离职" :value="2" />
                    <el-option label="休假" :value="3" />
                  </el-select>
                </el-form-item>
              </el-col>

            </el-row>
            
            <!-- 第五行 -->
            <el-row :gutter="40">
              

            </el-row>
            
            <!-- 第六行 - 密码修改 -->
            <el-row :gutter="40" v-if="isEditMode">
              <el-col :span="12">
                <el-form-item label="新密码">
                  <el-input 
                    v-model="formData.newPassword" 
                    type="password"
                    placeholder="留空则不修改密码"
                    show-password
                    clearable
                  />
                </el-form-item>
              </el-col>
              
              <el-col :span="12">
                <el-form-item label="确认密码">
                  <el-input 
                    v-model="formData.confirmPassword" 
                    type="password"
                    placeholder="请再次输入密码"
                    show-password
                    clearable
                  />
                </el-form-item>
              </el-col>
            </el-row>
            
            <!-- 底部按钮 -->
            <div class="form-footer" v-if="isEditMode">
              <el-button type="primary" @click="handleSubmit" :loading="submitting">保存修改</el-button>
              <el-button @click="handleCancel">取消</el-button>
            </div>
          </el-form>
        </div>
        
        <!-- 账号安全 -->
        <div class="main-card security-card">
          <div class="card-header">
            <span class="header-title">账号安全</span>
          </div>
          
          <div class="security-items">
            <div class="security-item">
              <div class="security-left">
                <i class="el-icon-lock security-icon"></i>
                <div>
                  <div class="security-title">登录密码</div>
                  <div class="security-desc">定期修改密码可以提高账号安全性</div>
                </div>
              </div>
              <el-button type="text" @click="showPasswordDialog">修改密码</el-button>
            </div>

          </div>
        </div>
      </div>
    </div>
    
    <!-- 修改密码对话框 -->
    <el-dialog title="修改密码" :visible.sync="passwordDialogVisible" width="500px">
      <el-form :model="passwordForm" label-width="100px" ref="passwordForm">
        <el-form-item label="当前密码" required>
          <el-input v-model="passwordForm.oldPassword" type="password" placeholder="请输入当前密码" show-password />
        </el-form-item>
        <el-form-item label="新密码" required>
          <el-input v-model="passwordForm.newPassword" type="password" placeholder="请输入新密码" show-password />
        </el-form-item>
        <el-form-item label="确认密码" required>
          <el-input v-model="passwordForm.confirmPassword" type="password" placeholder="请再次输入新密码" show-password />
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button @click="passwordDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleChangePassword" :loading="passwordSubmitting">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import AvatarUpload from '@/components/AvatarUpload.vue'
import { getUserInfo, updateUserInfo, getUserStats } from '@/api/user'
import { getDepartmentList } from '@/api/department'
import { getGradePage } from '@/api/grade'

export default {
  name: 'Profile',
  components: {
    AvatarUpload
  },
  data() {
    return {
      isEditMode: false,
      submitting: false,
      passwordDialogVisible: false,
      passwordSubmitting: false,
      userInfo: {
        id: null,
        name: '',
        avatar: '',
        gender: 1,
        genderText: '',
        phone: '',
        email: '',
        position: '',
        departmentName: '',
        departmentId: null,
        gradeId: null,
        entryDate: '',
        status: 1,
        birthDate: ''
      },
      formData: {
        name: '',
        gender: 1,
        birthDate: '',
        phone: '',
        email: '',
        departmentId: null,
        departmentName: '',
        position: '',
        gradeId: null,
        entryDate: '',
        status: 1,
        newPassword: '',
        confirmPassword: ''
      },
      passwordForm: {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      stats: {
        attendanceDays: 0,
        leaveDays: 0,
        overtimeHours: 0
      },
      departmentList: [],
      gradeList: []
    }
  },
  created() {
    this.loadUserInfo()
    this.loadDepartments()
    this.loadGrades()
    this.loadStats()
  },
  methods: {
    async loadUserInfo() {
      try {
        const res = await getUserInfo()
        if (res.code === 1 && res.data) {
          const data = res.data
          this.userInfo = {
            id: data.id,
            name: data.name || '',
            avatar: data.avatar || '',
            gender: parseInt(data.sex) || 1,  // 后端返回 sex，转换为数字
            genderText: data.sex === '1' ? '男' : (data.sex === '2' ? '女' : '未知'),
            phone: data.phone || '',
            email: data.email || '',
            position: data.positionName || '',  // 使用 positionName
            departmentName: data.departmentName || '',
            departmentId: data.departmentId,
            gradeId: data.gradeId,
            entryDate: data.entryDate || '',
            status: data.status || 1,
            birthDate: data.birthday || ''  // 后端返回 birthday
          }
          
          // 同步到表单
          this.formData = {
            name: data.name || '',
            gender: parseInt(data.sex) || 1,
            birthDate: data.birthday || '',
            phone: data.phone || '',
            email: data.email || '',
            departmentId: data.departmentId,
            departmentName: data.departmentName || '',
            position: data.positionName || '',
            gradeId: data.gradeId,
            entryDate: data.entryDate || '',
            status: data.status || 1,
            newPassword: '',
            confirmPassword: ''
          }
        }
      } catch (error) {
        console.error('加载用户信息失败:', error)
        this.$message.error('加载用户信息失败')
      }
    },
    
    async loadDepartments() {
      try {
        const res = await getDepartmentList({ page: 1, limit: 100 })
        if (res.code === 1 && res.data) {
          this.departmentList = res.data.list || []
        }
      } catch (error) {
        console.error('加载部门列表失败:', error)
      }
    },
    
    async loadGrades() {
      try {
        const res = await getGradePage({ page: 1, limit: 100 })
        if (res.code === 1 && res.data) {
          this.gradeList = res.data.list || []
        }
      } catch (error) {
        console.error('加载职级列表失败:', error)
      }
    },

    
    toggleEditMode() {
      this.isEditMode = !this.isEditMode
      if (!this.isEditMode) {
        // 取消编辑时恢复原数据
        this.resetFormData()
      }
    },
    
    resetFormData() {
      this.formData = {
        name: this.userInfo.name,
        gender: this.userInfo.gender,
        birthDate: this.userInfo.birthDate,
        phone: this.userInfo.phone,
        email: this.userInfo.email,
        departmentId: this.userInfo.departmentId,
        position: this.userInfo.position,
        gradeId: this.userInfo.gradeId,
        entryDate: this.userInfo.entryDate,
        status: this.userInfo.status,
        newPassword: '',
        confirmPassword: ''
      }
    },
    
    handleAvatarChange(url) {
      console.log('头像已更新:', url)
      // 更新用户信息中的头像
      this.userInfo.avatar = url
      // 立即保存到后端
      this.saveAvatar(url)
    },
    
    async saveAvatar(avatarUrl) {
      try {
        const res = await updateUserInfo({
          avatar: avatarUrl
        })
        
        if (res.code === 1) {
          this.$message.success('头像保存成功')
        } else {
          this.$message.error(res.msg || '头像保存失败')
        }
      } catch (error) {
        console.error('保存头像失败:', error)
        this.$message.error('保存头像失败')
      }
    },
    
    async handleSubmit() {
      // 验证密码
      if (this.formData.newPassword && this.formData.newPassword !== this.formData.confirmPassword) {
        this.$message.error('两次输入的密码不一致')
        return
      }
      
      // 验证手机号
      if (this.formData.phone && !/^1[3-9]\d{9}$/.test(this.formData.phone)) {
        this.$message.error('手机号格式不正确')
        return
      }
      
      // 验证邮箱
      if (this.formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formData.email)) {
        this.$message.error('邮箱格式不正确')
        return
      }
      
      this.submitting = true
      
      try {
        const submitData = {
          userId: this.userInfo.id,
          name: this.formData.name,
          gender: this.formData.gender,
          birthDate: this.formData.birthDate,
          phone: this.formData.phone,
          email: this.formData.email,
          departmentId: this.formData.departmentId,
          position: this.formData.position,
          gradeId: this.formData.gradeId,
          entryDate: this.formData.entryDate,
          status: this.formData.status
        }
        
        // 如果修改了密码，添加到提交数据
        if (this.formData.newPassword) {
          submitData.newPassword = this.formData.newPassword
        }
        
        const res = await updateUserInfo(submitData)
        
        if (res.code === 1) {
          this.$message.success('保存成功')
          this.isEditMode = false
          this.loadUserInfo()
        } else {
          this.$message.error(res.msg || '保存失败')
        }
      } catch (error) {
        console.error('保存失败:', error)
        this.$message.error('保存失败')
      } finally {
        this.submitting = false
      }
    },
    
    handleCancel() {
      this.isEditMode = false
      this.resetFormData()
    },
    
    showPasswordDialog() {
      this.passwordForm = {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
      this.passwordDialogVisible = true
    },
    
    async handleChangePassword() {
      if (!this.passwordForm.oldPassword) {
        this.$message.error('请输入当前密码')
        return
      }
      
      if (!this.passwordForm.newPassword || this.passwordForm.newPassword.length < 6) {
        this.$message.error('新密码长度至少 6 位')
        return
      }
      
      if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
        this.$message.error('两次输入的密码不一致')
        return
      }
      
      this.passwordSubmitting = true
      
      try {
        const res = await updateUserInfo({
          userId: this.userInfo.id,
          oldPassword: this.passwordForm.oldPassword,
          newPassword: this.passwordForm.newPassword
        })
        
        if (res.code === 1) {
          this.$message.success('密码修改成功，请重新登录')
          this.passwordDialogVisible = false
          setTimeout(() => {
            this.$router.push('/login')
          }, 1500)
        } else {
          this.$message.error(res.msg || '密码修改失败')
        }
      } catch (error) {
        console.error('密码修改失败:', error)
        this.$message.error('密码修改失败')
      } finally {
        this.passwordSubmitting = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.profile-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 84px);
}

.profile-content {
  display: flex;
  gap: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.profile-sidebar {
  width: 360px;
  flex-shrink: 0;
}

.profile-main {
  flex: 1;
  min-width: 0;
}

.user-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e8eaed;
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.avatar-section {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.user-basic-info {
  text-align: center;
  margin-bottom: 24px;
}

.user-name {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.user-position {
  font-size: 14px;
  color: #909399;
  margin-bottom: 16px;
}

.user-meta {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #606266;
}

.quick-info {
  .info-item {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: #909399;
    }
    
    .value {
      font-size: 14px;
      color: #303133;
      font-weight: 500;
    }
  }
}

.stats-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  
  .stat-item {
    flex: 1;
    text-align: center;
    
    .stat-value {
      font-size: 28px;
      font-weight: 700;
      color: #409EFF;
      margin-bottom: 8px;
    }
    
    .stat-label {
      font-size: 13px;
      color: #909399;
    }
  }
  
  .stat-divider {
    width: 1px;
    height: 40px;
    background: #e8eaed;
    margin: 0 16px;
  }
}

.main-card {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.security-card {
  .security-items {
    .security-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
      border-bottom: 1px solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .security-left {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        
        .security-icon {
          font-size: 24px;
          color: #409EFF;
          margin-top: 2px;
        }
        
        .security-title {
          font-size: 15px;
          font-weight: 500;
          color: #303133;
          margin-bottom: 6px;
        }
        
        .security-desc {
          font-size: 13px;
          color: #909399;
        }
      }
    }
  }
}

.form-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e8eaed;
  display: flex;
  gap: 12px;
  justify-content: center;
}

::v-deep .el-form-item {
  margin-bottom: 24px;
}

::v-deep .avatar-upload {
  display: inline-block;
}
</style>
