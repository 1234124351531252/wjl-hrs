import Layout from '@/layout/index.vue'

/**
 * 所有可能的路由配置（根据权限动态加载）
 */
export const constantRoutes = [
  {
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    hidden: true
  },
  {
    path: '/register',
    component: () => import('@/views/register/index.vue'),
    hidden: true
  },
  {
    path: '/404',
    component: () => import('@/views/404.vue'),
    hidden: true
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '工作台', icon: 'el-icon-s-home' }
      }
    ]
  }
]

/**
 * 异步路由（需要根据权限动态加载）
 */
export const asyncRoutes = [
  // 系统管理
  {
    path: '/system',
    component: Layout,
    redirect: '/system/announcement',
    name: 'System',
    meta: { title: '系统管理', icon: 'el-icon-setting' },
    children: [
      {
        path: 'announcement',
        name: 'Announcement',
        component: () => import('@/views/system/announcement.vue'),
        meta: { title: '公告管理', icon: 'el-icon-bell', permission: 'system:announcement' }
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/views/system/role.vue'),
        meta: { title: '角色管理', icon: 'el-icon-user-solid', permission: 'system:role' }
      },
      {
        path: 'permission',
        name: 'Permission',
        component: () => import('@/views/system/permission.vue'),
        meta: { title: '权限管理', icon: 'el-icon-lock', permission: 'system:permission' }
      },
      {
        path: 'user-permission',
        name: 'UserPermission',
        component: () => import('@/views/system/user-permission.vue'),
        meta: { title: '用户权限', icon: 'el-icon-s-custom', permission: 'system:user' }
      }
    ]
  },
  // 组织架构
  {
    path: '/organization',
    component: Layout,
    redirect: '/organization/department',
    name: 'Organization',
    meta: { title: '组织架构', icon: 'el-icon-office-building' },
    children: [
      {
        path: 'department',
        name: 'Department',
        component: () => import('@/views/organization/department.vue'),
        meta: { title: '部门管理', icon: 'el-icon-connection', permission: 'organization:department' }
      },
      {
        path: 'position',
        name: 'Position',
        component: () => import('@/views/organization/position.vue'),
        meta: { title: '岗位管理', icon: 'el-icon-set-up', permission: 'organization:position' }
      }
    ]
  },
  // 员工管理
  {
    path: '/employee',
    component: Layout,
    redirect: '/employee/archive',
    name: 'Employee',
    meta: { title: '员工管理', icon: 'el-icon-user-solid' },
    children: [
      {
        path: 'archive',
        name: 'EmployeeArchive',
        component: () => import('@/views/employee/archive.vue'),
        meta: { title: '员工信息', icon: 'el-icon-document', permission: 'employee:archive' }
      },
      {
        path: 'profile-detail',
        name: 'EmployeeProfile',
        component: () => import('@/views/employee/profile-detail.vue'),
        meta: { title: '员工档案', icon: 'el-icon-tickets', permission: 'employee:profile' }
      },
      {
        path: 'transfer',
        name: 'EmployeeTransfer',
        component: () => import('@/views/employee/transfer.vue'),
        meta: { title: '变动记录', icon: 'el-icon-sort', permission: 'employee:transfer' }
      },
      {
        path: 'transfer-detail/:id',
        name: 'TransferDetail',
        component: () => import('@/views/employee/transfer-detail.vue'),
        meta: { title: '变动记录详情', hidden: true }
      }
    ]
  },
  // 考勤管理
  {
    path: '/attendance',
    component: Layout,
    redirect: '/attendance/record',
    name: 'Attendance',
    meta: { title: '考勤管理', icon: 'el-icon-date' },
    children: [
      {
        path: 'record',
        name: 'AttendanceRecord',
        component: () => import('@/views/attendance/record.vue'),
        meta: { title: '打卡记录', icon: 'el-icon-time', permission: 'attendance:record' }
      }
    ]
  },
  // 审批流程
  {
    path: '/approval',
    component: Layout,
    redirect: '/approval/leave',
    name: 'Approval',
    meta: { title: '审批流程', icon: 'el-icon-s-check' },
    children: [
      {
        path: 'leave',
        name: 'ApprovalLeave',
        component: () => import('@/views/approval/leave.vue'),
        meta: { title: '请假审批', icon: 'el-icon-document-delete', permission: 'approval:leave' }
      },
      {
        path: 'overtime',
        name: 'ApprovalOvertime',
        component: () => import('@/views/approval/overtime.vue'),
        meta: { title: '加班审批', icon: 'el-icon-time', permission: 'approval:overtime' }
      }
    ]
  },
  // 审批流程
  {
    path: '/approval',
    component: Layout,
    redirect: '/approval/leave',
    name: 'Approval',
    meta: { title: '审批流程', icon: 'el-icon-s-check' },
    children: [
      {
        path: 'leave',
        name: 'ApprovalLeave',
        component: () => import('@/views/approval/leave.vue'),
        meta: { title: '请假审批', icon: 'el-icon-document-delete', permission: 'approval:leave' }
      },
      {
        path: 'overtime',
        name: 'ApprovalOvertime',
        component: () => import('@/views/approval/overtime.vue'),
        meta: { title: '加班审批', icon: 'el-icon-time', permission: 'approval:overtime' }
      }
    ]
  },
  // 薪酬管理
  {
    path: '/salary',
    component: Layout,
    redirect: '/salary/list',
    name: 'Salary',
    meta: { title: '薪酬管理', icon: 'el-icon-coin' },
    children: [
      {
        path: 'list',
        name: 'SalaryList',
        component: () => import('@/views/salary/salary-list.vue'),
        meta: { title: '薪资列表', icon: 'el-icon-money', permission: 'salary:list' }
      },
      {
        path: 'social-security',
        name: 'SocialSecurity',
        component: () => import('@/views/salary/social-security.vue'),
        meta: { title: '社保公积金', icon: 'el-icon-notebook-2', permission: 'social-security:payment' }
      }
    ]
  },

  // 个人中心
  {
    path: '/profile',
    component: Layout,
    redirect: '/profile/index',
    name: 'Profile',
    meta: { title: '个人中心', icon: 'el-icon-user' },
    children: [
      {
        path: 'index',
        name: 'ProfileInfo',
        component: () => import('@/views/profile/index.vue'),
        meta: { title: '个人信息', icon: 'el-icon-info', permission: 'profile:info' }
      }
    ]
  }
]

/**
 * 根据权限过滤路由
 * @param {Array} routes 路由配置
 * @param {Array} permissions 用户权限列表
 * @returns {Array} 过滤后的路由
 */
export function filterAsyncRoutes(routes, permissions) {
  const result = []
  
  routes.forEach(route => {
    // 创建路由副本
    const tmp = { ...route }
    
    // 如果有子路由，递归过滤
    if (tmp.children) {
      tmp.children = filterAsyncRoutes(tmp.children, permissions)
    }
    
    // 如果路由有权限要求，检查是否有权限
    if (tmp.meta && tmp.meta.permission) {
      if (permissions.includes(tmp.meta.permission)) {
        // 有权限，添加该路由
        result.push(tmp)
      }
    } else {
      // 没有权限要求（如父级菜单），只要有子路由就添加
      if (tmp.children && tmp.children.length > 0) {
        result.push(tmp)
      } else if (!tmp.meta || !tmp.meta.permission) {
        // 没有权限要求的叶子节点也添加（如工作台）
        result.push(tmp)
      }
    }
  })
  
  return result
}
