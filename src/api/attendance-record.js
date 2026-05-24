import request from '@/utils/request'
import { getToken } from '@/utils/cookies'

/**
 * 分页查询打卡记录
 */
export function getAttendanceRecordPage(params) {
  return request({
    url: '/admin/attendance/page',
    method: 'get',
    params
  })
}

/**
 * 根据日期范围查询打卡记录列表
 */
export function getAttendanceRecordList(params) {
  return request({
    url: '/admin/attendance/list',
    method: 'get',
    params
  })
}

/**
 * 创建打卡记录
 */
export function createAttendanceRecord(data) {
  return request({
    url: '/admin/attendance-record',
    method: 'post',
    data
  })
}

/**
 * 更新打卡记录
 */
export function updateAttendanceRecord(data) {
  return request({
    url: '/admin/attendance',
    method: 'put',
    data
  })
}

/**
 * 删除打卡记录
 */
export function deleteAttendanceRecord(id) {
  return request({
    url: `/admin/attendance-record/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除打卡记录
 */
export function batchDeleteAttendanceRecord(ids) {
  return request({
    url: '/admin/attendance-record/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 获取打卡统计
 */
export function getAttendanceStatistics(params) {
  return request({
    url: '/admin/attendance/statistics',
    method: 'get',
    params
  })
}

/**
 * 导出打卡记录 Excel
 */
export function exportAttendanceExcel(params) {
  // 直接使用 window.open 下载，不使用 axios
  const token = getToken()
  const baseUrl = process.env.VUE_APP_BASE_API || '/api'
  
  // 构建 URL，添加 token 参数
  let url = `${baseUrl}/admin/attendance/export?startDate=${params.startDate}&endDate=${params.endDate}`
  if (params.departmentIds) {
    url += `&departmentIds=${params.departmentIds}`
  }
  // 添加 token 参数（重要！）
  if (token) {
    url += `&token=${encodeURIComponent(token)}`
  }
  
  // 创建隐藏的 iframe 来下载文件
  const iframe = document.createElement('iframe')
  iframe.style.display = 'none'
  iframe.src = url
  document.body.appendChild(iframe)
  
  // 清理 iframe
  setTimeout(() => {
    document.body.removeChild(iframe)
  }, 1000)
}
