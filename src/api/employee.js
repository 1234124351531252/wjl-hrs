import request from '@/utils/request'
import { getToken } from '@/utils/cookies'

/**
 * 分页查询员工信息列表（从 employee 表）
 */
export function getEmployeePage(params) {
  return request({
    url: '/admin/employee/page',
    method: 'get',
    params: {
      pageNum: params.pageNum,
      pageSize: params.pageSize,
      departmentId: params.departmentId,
      gradeId: params.gradeId,
      postId: params.postId,
      name: params.name,
      phone: params.phone,
      status: params.status
    }
  })
}

/**
 * 分页查询员工档案列表（从 employee_profile 表）
 */
export function getEmployeeProfilePage(params) {
  return request({
    url: '/admin/employee/profile/page',
    method: 'get',
    params: {
      pageNum: params.pageNum,
      pageSize: params.pageSize,
      name: params.name,
      phone: params.phone,
      status: params.status
    }
  })
}

/**
 * 分页查询员工列表（别名）
 */
export function getEmployeeList(params) {
  return getEmployeePage(params)
}

/**
 * 根据部门 ID 查询员工列表
 */
export function getEmployeeListByDepartment(departmentId) {
  return request({
    url: '/admin/employee/list-by-department',
    method: 'get',
    params: { departmentId }
  })
}

/**
 * 根据职级 ID 查询员工列表
 */
export function getEmployeeListByGrade(gradeId) {
  return request({
    url: '/admin/employee/list-by-grade',
    method: 'get',
    params: { gradeId }
  })
}

/**
 * 查询所有在职员工列表
 */
export function getActiveEmployees() {
  return request({
    url: '/admin/employee/active',
    method: 'get'
  })
}

/**
 * 根据 ID 查询员工档案详情
 */
export function getEmployeeById(id) {
  return request({
    url: `/admin/employee/${id}`,
    method: 'get'
  })
}

/**
 * 根据用户 ID 查询员工档案详情
 */
export function getEmployeeByUserId(userId) {
  return request({
    url: `/admin/employee/user/${userId}`,
    method: 'get'
  })
}

/**
 * 创建员工档案
 */
export function createEmployee(data) {
  return request({
    url: '/admin/employee',
    method: 'post',
    data
  })
}

/**
 * 更新员工档案
 */
export function updateEmployee(data) {
  return request({
    url: '/admin/employee',
    method: 'put',
    data
  })
}

/**
 * 删除员工档案
 */
export function deleteEmployee(id) {
  return request({
    url: `/admin/employee/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除员工档案
 */
export function batchDeleteEmployee(ids) {
  return request({
    url: '/admin/employee/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 获取员工状态枚举
 */
export function getStatusList() {
  return request({
    url: '/admin/employee/status-list',
    method: 'get'
  })
}

/**
 * 获取员工状态统计
 */
export function getStatusStatistics() {
  return request({
    url: '/admin/employee/status-statistics',
    method: 'get'
  })
}

/**
 * 导出员工档案 Excel
 */
export function exportEmployeeExcel(params) {
  // 直接使用 iframe 下载，不使用 axios
  const token = getToken()
  
  if (!token) {
    console.error('Token 不存在，请先登录')
    return Promise.reject(new Error('未登录'))
  }
  
  const baseUrl = process.env.VUE_APP_BASE_API || ''
  
  // 构建 URL 参数数组
  const queryParams = []
  
  // 添加筛选参数
  if (params.departmentId) {
    queryParams.push(`departmentId=${params.departmentId}`)
  }
  if (params.gradeId) {
    queryParams.push(`gradeId=${params.gradeId}`)
  }
  if (params.postId) {
    queryParams.push(`postId=${params.postId}`)
  }
  if (params.name) {
    queryParams.push(`name=${encodeURIComponent(params.name)}`)
  }
  if (params.status !== undefined && params.status !== null) {
    queryParams.push(`status=${params.status}`)
  }
  
  // 添加 token 参数（重要！）
  queryParams.push(`token=${encodeURIComponent(token)}`)
  
  // 构建完整 URL
  const url = `${baseUrl}/admin/employee/export?${queryParams.join('&')}`
  
  console.log('导出 URL:', url)
  console.log('Token 长度:', token.length)
  
  // 创建隐藏的 iframe 来下载文件
  const iframe = document.createElement('iframe')
  iframe.style.display = 'none'
  iframe.src = url
  document.body.appendChild(iframe)
  
  // 清理 iframe
  setTimeout(() => {
    document.body.removeChild(iframe)
  }, 1000)
  
  return Promise.resolve()
}

// ============================================
// 教育经历管理
// ============================================

/**
 * 查询用户教育经历列表
 */
export function getEducationList(userId) {
  return request({
    url: '/admin/employee/education/list',
    method: 'get',
    params: { userId }
  })
}

/**
 * 根据 ID 查询教育经历详情
 */
export function getEducationById(id) {
  return request({
    url: `/admin/employee/education/${id}`,
    method: 'get'
  })
}

/**
 * 新增教育经历
 */
export function createEducation(data) {
  return request({
    url: '/admin/employee/education',
    method: 'post',
    data
  })
}

/**
 * 更新教育经历
 */
export function updateEducation(data) {
  return request({
    url: '/admin/employee/education',
    method: 'put',
    data
  })
}

/**
 * 删除教育经历
 */
export function deleteEducation(id) {
  return request({
    url: `/admin/employee/education/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除教育经历
 */
export function batchDeleteEducation(ids) {
  return request({
    url: '/admin/employee/education/batch',
    method: 'delete',
    data: ids
  })
}

// ============================================
// 工作经历管理
// ============================================

/**
 * 查询用户工作经历列表
 */
export function getWorkExperienceList(userId) {
  return request({
    url: '/admin/employee/work-experience/list',
    method: 'get',
    params: { userId }
  })
}

/**
 * 根据 ID 查询工作经历详情
 */
export function getWorkExperienceById(id) {
  return request({
    url: `/admin/employee/work-experience/${id}`,
    method: 'get'
  })
}

/**
 * 新增工作经历
 */
export function createWorkExperience(data) {
  return request({
    url: '/admin/employee/work-experience',
    method: 'post',
    data
  })
}

/**
 * 更新工作经历
 */
export function updateWorkExperience(data) {
  return request({
    url: '/admin/employee/work-experience',
    method: 'put',
    data
  })
}

/**
 * 删除工作经历
 */
export function deleteWorkExperience(id) {
  return request({
    url: `/admin/employee/work-experience/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除工作经历
 */
export function batchDeleteWorkExperience(ids) {
  return request({
    url: '/admin/employee/work-experience/batch',
    method: 'delete',
    data: ids
  })
}

// ============================================
// 家庭成员管理
// ============================================

/**
 * 查询用户家庭成员列表
 */
export function getFamilyList(userId) {
  return request({
    url: '/admin/employee/family/list',
    method: 'get',
    params: { userId }
  })
}

/**
 * 根据 ID 查询家庭成员详情
 */
export function getFamilyById(id) {
  return request({
    url: `/admin/employee/family/${id}`,
    method: 'get'
  })
}

/**
 * 新增家庭成员
 */
export function createFamily(data) {
  return request({
    url: '/admin/employee/family',
    method: 'post',
    data
  })
}

/**
 * 更新家庭成员
 */
export function updateFamily(data) {
  return request({
    url: '/admin/employee/family',
    method: 'put',
    data
  })
}

/**
 * 删除家庭成员
 */
export function deleteFamily(id) {
  return request({
    url: `/admin/employee/family/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除家庭成员
 */
export function batchDeleteFamily(ids) {
  return request({
    url: '/admin/employee/family/batch',
    method: 'delete',
    data: ids
  })
}

// ============================================
// 专业证书管理
// ============================================

/**
 * 查询用户专业证书列表
 */
export function getCertificateList(userId) {
  return request({
    url: '/admin/employee/certificate/list',
    method: 'get',
    params: { userId }
  })
}

/**
 * 根据 ID 查询专业证书详情
 */
export function getCertificateById(id) {
  return request({
    url: `/admin/employee/certificate/${id}`,
    method: 'get'
  })
}

/**
 * 新增专业证书
 */
export function createCertificate(data) {
  return request({
    url: '/admin/employee/certificate',
    method: 'post',
    data
  })
}

/**
 * 更新专业证书
 */
export function updateCertificate(data) {
  return request({
    url: '/admin/employee/certificate',
    method: 'put',
    data
  })
}

/**
 * 删除专业证书
 */
export function deleteCertificate(id) {
  return request({
    url: `/admin/employee/certificate/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除专业证书
 */
export function batchDeleteCertificate(ids) {
  return request({
    url: '/admin/employee/certificate/batch',
    method: 'delete',
    data: ids
  })
}
