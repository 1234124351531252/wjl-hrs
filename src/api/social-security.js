import request from '@/utils/request'
import { getToken } from '@/utils/cookies'

/**
 * 分页查询社保公积金记录
 */
export function getSocialSecurityPage(params) {
  return request({
    url: '/admin/social-security/page',
    method: 'get',
    params
  })
}

/**
 * 根据年月查询社保公积金列表
 */
export function getSocialSecurityList(params) {
  return request({
    url: '/admin/social-security/list',
    method: 'get',
    params
  })
}

/**
 * 获取我的社保公积金
 */
export function getMySocialSecurity(params) {
  return request({
    url: '/admin/social-security/my',
    method: 'get',
    params
  })
}

/**
 * 保存或更新社保公积金记录
 */
export function saveOrUpdateSocialSecurity(data) {
  return request({
    url: '/admin/social-security',
    method: 'post',
    data
  })
}

/**
 * 批量保存社保公积金记录
 */
export function batchSaveSocialSecurity(data) {
  return request({
    url: '/admin/social-security/batch',
    method: 'post',
    data
  })
}

/**
 * 删除社保公积金记录
 */
export function deleteSocialSecurity(id) {
  return request({
    url: `/admin/social-security/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除社保公积金记录
 */
export function batchDeleteSocialSecurity(ids) {
  return request({
    url: '/admin/social-security/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 计算社保公积金
 */
export function calculateSocialSecurity(data) {
  return request({
    url: '/admin/social-security/calculate',
    method: 'post',
    data
  })
}

/**
 * 导出社保公积金 Excel
 */
export function exportSocialSecurityExcel(params) {
  // 直接使用 iframe 下载，不使用 axios
  const token = getToken()
  const baseUrl = process.env.VUE_APP_BASE_API || '/api'
  
  // 构建 URL，添加 token 参数
  let url = `${baseUrl}/admin/social-security/export`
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
