import request from '@/utils/request'

/**
 * 获取员工统计数据
 */
export function getEmployeeStats() {
  return request({
    url: '/admin/dashboard/employee-stats',
    method: 'get'
  })
}

/**
 * 获取性别占比数据
 */
export function getGenderRatio() {
  return request({
    url: '/admin/dashboard/gender-ratio',
    method: 'get'
  })
}

/**
 * 获取部门人数分布
 */
export function getDeptStats() {
  return request({
    url: '/admin/dashboard/dept-stats',
    method: 'get'
  })
}

/**
 * 获取最近公告列表
 */
export function getRecentAnnouncements() {
  return request({
    url: '/admin/dashboard/recent-announcements',
    method: 'get'
  })
}

/**
 * 获取待办事项列表
 */
export function getTodos() {
  return request({
    url: '/admin/dashboard/todos',
    method: 'get'
  })
}

/**
 * 获取员工列表（首页使用）
 */
export function getEmployeeList(params) {
  return request({
    url: '/admin/dashboard/employee-list',
    method: 'get',
    params
  })
}
