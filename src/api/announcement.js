import request from '@/utils/request'

/**
 * 分页查询公告列表
 */
export function getAnnouncementPage(params) {
  return request({
    url: '/admin/announcement/page',
    method: 'get',
    params
  })
}

/**
 * 根据 ID 查询公告详情
 */
export function getAnnouncementById(id) {
  return request({
    url: `/admin/announcement/${id}`,
    method: 'get'
  })
}

/**
 * 创建公告
 */
export function saveAnnouncement(data) {
  return request({
    url: '/admin/announcement',
    method: 'post',
    data
  })
}

/**
 * 更新公告
 */
export function updateAnnouncement(data) {
  return request({
    url: '/admin/announcement',
    method: 'put',
    data
  })
}

/**
 * 删除公告
 */
export function deleteAnnouncement(id) {
  return request({
    url: `/admin/announcement/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除公告
 */
export function deleteBatchAnnouncements(ids) {
  return request({
    url: '/admin/announcement/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 发布公告
 */
export function publishAnnouncement(id) {
  return request({
    url: `/admin/announcement/${id}/publish`,
    method: 'put'
  })
}

/**
 * 下架公告
 */
export function unpublishAnnouncement(id) {
  return request({
    url: `/admin/announcement/${id}/unpublish`,
    method: 'put'
  })
}

/**
 * 获取公告类型列表
 */
export function getTypeList() {
  return request({
    url: '/admin/announcement/type-list',
    method: 'get'
  })
}

/**
 * 获取公告状态列表
 */
export function getStatusList() {
  return request({
    url: '/admin/announcement/status-list',
    method: 'get'
  })
}
