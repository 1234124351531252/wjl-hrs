<template>
  <div class="app-wrapper">
    <!-- 侧边栏 -->
    <el-aside :width="isCollapse ? '64px' : '200px'" class="sidebar">
      <div class="logo-container">
        <img v-if="!isCollapse" src="../assets/logo.png" style="height: 70px;width: 195px;">
        <img v-else src="../assets/logo-min.png" style="height: 40px;width: 40px;">
      </div>
      
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :unique-opened="false"
        :collapse-transition="false"
        mode="vertical"
        class="sidebar-menu"
      >
        <!-- 首页 -->
        <el-menu-item index="/dashboard" @click="handleMenuClick('/dashboard')">
          <i class="el-icon-s-home"></i>
          <template slot="title">首页</template>
        </el-menu-item>

        <!-- 组织架构管理 -->
        <el-submenu v-if="hasPermission('organization:department') || hasPermission('organization:position')" index="organization">
          <template slot="title">
            <i class="el-icon-office-building"></i>
            <span>组织架构</span>
          </template>
          <el-menu-item v-if="hasPermission('organization:department')" index="/organization/department" @click="handleMenuClick('/organization/department')">
            <i class="el-icon-connection"></i>
            <span>部门管理</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('organization:position')" index="/organization/position" @click="handleMenuClick('/organization/position')">
            <i class="el-icon-set-up"></i>
            <span>岗位管理</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('organization:level')" index="/organization/level" @click="handleMenuClick('/organization/level')">
            <i class="el-icon-set-up"></i>
            <span>职级管理</span>
          </el-menu-item>
        </el-submenu>

        <!-- 员工信息管理 -->
        <el-submenu v-if="hasPermission('employee:archive') || hasPermission('employee:profile')" index="employee">
          <template slot="title">
            <i class="el-icon-user"></i>
            <span>员工管理</span>
          </template>
          <el-menu-item v-if="hasPermission('employee:archive')" index="/employee/archive" @click="handleMenuClick('/employee/archive')">
            <i class="el-icon-document"></i>
            <span>员工信息</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('employee:profile')" index="/employee/profile" @click="handleMenuClick('/employee/profile')">
            <i class="el-icon-tickets"></i>
            <span>员工档案</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('employee:transfer')" index="/employee/transfer" @click="handleMenuClick('/employee/transfer')">
            <i class="el-icon-sort"></i>
            <span>变动记录</span>
          </el-menu-item>
        </el-submenu>

        <!-- 考勤与排班 -->
        <el-submenu v-if="hasPermission('attendance:record')" index="attendance">
          <template slot="title">
            <i class="el-icon-date"></i>
            <span>考勤排班</span>
          </template>
          <el-menu-item v-if="hasPermission('attendance:record')" index="/attendance/record" @click="handleMenuClick('/attendance/record')">
            <i class="el-icon-time"></i>
            <span>打卡记录</span>
          </el-menu-item>
        </el-submenu>

        <!-- 薪酬社保 -->
        <el-submenu v-if="hasPermission('salary')" index="salary">
          <template slot="title">
            <i class="el-icon-coin"></i>
            <span>薪酬社保</span>
          </template>
          <el-menu-item v-if="hasPermission('salary:list')" index="/salary/list" @click="handleMenuClick('/salary/list')">
            <i class="el-icon-money"></i>
            <span>薪资管理</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('social-security:payment')" index="/salary/social-security" @click="handleMenuClick('/salary/social-security')">
            <i class="el-icon-notebook-2"></i>
            <span>社保公积金</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('social-security:template')" index="/salary/social-security-rate-template" @click="handleMenuClick('/salary/social-security-rate-template')">
            <i class="el-icon-notebook-2"></i>
            <span>薪资模板</span>
          </el-menu-item>
        </el-submenu>

        <!-- 审批流程 -->
        <el-submenu v-if="hasPermission('approval:leave') || hasPermission('approval:overtime')" index="approval">
          <template slot="title">
            <i class="el-icon-s-check"></i>
            <span>审批流程</span>
          </template>
          <el-menu-item v-if="hasPermission('approval:leave')" index="/approval/leave" @click="handleMenuClick('/approval/leave')">
            <i class="el-icon-document-delete"></i>
            <span>请假审批</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('approval:overtime')" index="/approval/overtime" @click="handleMenuClick('/approval/overtime')">
            <i class="el-icon-time"></i>
            <span>加班审批</span>
          </el-menu-item>
        </el-submenu>

        
        <!-- 系统管理 -->
        <el-submenu v-if="hasPermission('system:announcement') || hasPermission('system:role') || hasPermission('system:permission')" index="system">
          <template slot="title">
            <i class="el-icon-setting"></i>
            <span>系统管理</span>
          </template>
          <el-menu-item v-if="hasPermission('system:announcement')" index="/system/announcement" @click="handleMenuClick('/system/announcement')">
            <i class="el-icon-bell"></i>
            <span>公告管理</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('system:role')" index="/system/role" @click="handleMenuClick('/system/role')">
            <i class="el-icon-user-solid"></i>
            <span>角色管理</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('system:permission')" index="/system/permission" @click="handleMenuClick('/system/permission')">
            <i class="el-icon-lock"></i>
            <span>权限管理</span>
          </el-menu-item>
          <el-menu-item v-if="hasPermission('system:user')" index="/system/user-permission" @click="handleMenuClick('/system/user-permission')">
            <i class="el-icon-s-custom"></i>
            <span>用户权限</span>
          </el-menu-item>
        </el-submenu>
      </el-menu>

    </el-aside>

    <!-- 主内容区 -->
    <div class="main-container">
      <!-- 顶部导航 -->
      <el-header class="header">
        <div class="header-left">
          <i class="el-icon-s-fold collapse-icon" @click="toggleCollapse" v-if="isCollapse"></i>
          <i class="el-icon-s-unfold collapse-icon" @click="toggleCollapse" v-else></i>
        </div>
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <span class="user-info">
              <i class="el-icon-user-solid" style="margin-right: 5px;"></i>
              <span class="user-name">{{ userInfo.name || '未命名用户' }}</span>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="profile" >
                <i class="el-icon-user"></i> 个人中心
              </el-dropdown-item>
              <el-dropdown-item command="logout" divided>
                <i class="el-icon-switch-button"></i> 退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 内容区域 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </div>
  </div>
</template>

<script>
import { getUserInfo, removeToken, removeUserInfo } from '@/utils/cookies'
import store, { resetPermissionState } from '@/store'

export default {
  name: 'Layout',
  data() {
    return {
      isCollapse: false,
      userInfo: {
        name: '管理员',
        avatar: ''
      }
    }
  },
  computed: {
    activeMenu() {
      return this.$route.path
    },
    // 从 Vuex 获取权限列表
    permissions() {
      return store.getters.permissions || []
    },
    // 根据权限过滤后的路由
    permissionRoutes() {
      return this.$router.options.routes.filter(route => {
        // 隐藏的路由不显示
        if (route.hidden) return false
        
        // 没有 meta 或没有 permission 要求的路由直接显示
        if (!route.meta || !route.meta.permission) return true
        
        // 检查是否有权限
        return this.permissions.includes(route.meta.permission)
      })
    }
  },
  mounted() {
    this.loadUserInfo()
  },
  methods: {
    // 检查是否有某个权限
    hasPermission(permission) {
      if (!permission) return true

      
      const hasPerm = this.permissions.includes(permission)
      console.log('权限检查:', permission, '- 结果:', hasPerm, '- 当前权限列表:', this.permissions)
      return hasPerm
    },
    loadUserInfo() {
      const userInfo = getUserInfo()
      console.log('加载用户信息:', userInfo)
      if (userInfo) {
        this.userInfo = {
          name: userInfo.name || userInfo.username || '未命名用户',
          avatar: userInfo.avatar || '',
          id: userInfo.id,
          username: userInfo.username,
          permissions: userInfo.permissions || []
        }
        console.log('用户信息加载成功:', this.userInfo)
      } else {
        console.warn('未找到用户信息，可能需要重新登录')
        // 如果没有用户信息，尝试从路由守卫重新获取
        this.$router.push('/login')
      }
    },
    toggleCollapse() {
      this.isCollapse = !this.isCollapse
    },
    handleMenuClick(path) {
      this.$router.push(path)
    },
    handleCommand(command) {
      if (command === 'logout') {
        this.handleLogout()
      } else if (command === 'profile') {
        this.$router.push('/profile/index')
      }
    },
    handleLogout() {
      this.$confirm('确认退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 重置权限状态
        resetPermissionState()
        // 清除 token 和用户信息
        removeToken()
        removeUserInfo()
        // 跳转到登录页
        this.$router.push('/login')
        this.$message.success('已退出登录')
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.app-wrapper {
  display: flex;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}
.aa ::v-deep .el-aside{

}


.sidebar {
  transition: width 0.3s;
  overflow-x: hidden;

  .logo-container {
    height: 90px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  }
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  
  .header {
    background: #fff;
    border-bottom: 1px solid #f0f0f0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    
    .header-left {
      .collapse-icon {
        font-size: 20px;
        cursor: pointer;
        transition: color 0.3s;
        
        &:hover {
          color: #409EFF;
        }
      }
    }
    
    .header-right {
      .user-info {
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        
        .user-name {
          font-size: 14px;
          color: #303133;
        }
      }
    }
  }
  
  .main-content {
    flex: 1;
    background: #f0f2f5;
    overflow-y: auto;
  }
}
</style>
