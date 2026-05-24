import request from '@/utils/request'

/**
 * 分页查询社保比例模板
 */
export function getTemplatePage(params) {
  return request({
    url: '/admin/social-security-rate-template/page',
    method: 'get',
    params
  })
}

/**
 * 查询所有启用的模板
 */
export function getActiveTemplates(params) {
  return request({
    url: '/admin/social-security-rate-template/list/active',
    method: 'get',
    params
  })
}

/**
 * 根据 ID 获取模板详情
 */
export function getTemplateById(id) {
  return request({
    url: `/admin/social-security-rate-template/${id}`,
    method: 'get'
  })
}

/**
 * 保存或更新模板
 */
export function saveOrUpdateTemplate(data) {
  return request({
    url: '/admin/social-security-rate-template',
    method: 'post',
    data
  })
}

/**
 * 删除模板
 */
export function deleteTemplate(id) {
  return request({
    url: `/admin/social-security-rate-template/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除模板
 */
export function batchDeleteTemplate(ids) {
  return request({
    url: '/admin/social-security-rate-template/batch',
    method: 'delete',
    data: ids
  })
}
