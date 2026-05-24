import request from '@/utils/request'
import { getToken } from '@/utils/cookies'

/**
 * 分页查询薪资列表
 */
export function page(params) {
  return request({
    url: '/admin/salary/page',
    method: 'get',
    params
  })
}

/**
 * 获取我的薪资
 */
export function getMySalary(params) {
  return request({
    url: '/admin/salary/my',
    method: 'get',
    params
  })
}

/**
 * 计算薪资（试算）
 */
export function calculateSalary(data) {
  return request({
    url: '/admin/salary/calculate',
    method: 'post',
    data
  })
}

/**
 * 自动计算并保存薪资
 */
export function calculateAndSave(data) {
  return request({
    url: '/admin/salary/calculate-and-save',
    method: 'post',
    data
  })
}

/**
 * 批量计算员工薪资
 */
export function batchCalculate(yearMonth, userIds) {
  return request({
    url: `/admin/salary/batch-calculate?yearMonth=${yearMonth}`,
    method: 'post',
    data: userIds
  })
}

/**
 * 保存或更新薪资
 */
export function saveOrUpdateSalary(data) {
  return request({
    url: '/admin/salary/save-or-update',
    method: 'post',
    data
  })
}

/**
 * 删除薪资记录
 */
export function deleteSalary(id) {
  return request({
    url: `/admin/salary/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除薪资记录
 */
export function deleteBatchSalaries(ids) {
  return request({
    url: '/admin/salary/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 导出薪资 Excel
 */
export function exportSalaryExcel(params) {
  // 直接使用 iframe 下载，不使用 axios
  const token = getToken()
  const baseUrl = process.env.VUE_APP_BASE_API || '/api'
  
  // 构建 URL，添加 token 参数
  let url = `${baseUrl}/admin/salary/export`
  const queryParams = []
  
  if (params.yearMonth) {
    queryParams.push(`yearMonth=${encodeURIComponent(params.yearMonth)}`)
  }
  if (params.deptId) {
    queryParams.push(`deptId=${params.deptId}`)
  }
  if (params.username) {
    queryParams.push(`username=${encodeURIComponent(params.username)}`)
  }
  // 添加 token 参数（重要！）
  if (token) {
    queryParams.push(`token=${encodeURIComponent(token)}`)
  }
  
  // 如果有参数，添加 ? 前缀
  if (queryParams.length > 0) {
    url += '?' + queryParams.join('&')
  }
  
  console.log('导出 URL:', url)
  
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
