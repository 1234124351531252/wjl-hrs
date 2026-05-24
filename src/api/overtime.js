import request from '@/utils/request'

/**
 * 分页查询待审批的加班申请列表
 */
export function getPendingOvertimesPage(params) {
  return request({
    url: '/admin/overtime/pending/page',
    method: 'get',
    params
  })
}

/**
 * 查询所有待审批的加班申请列表
 */
export function getPendingOvertimes() {
  return request({
    url: '/admin/overtime/pending/list',
    method: 'get'
  })
}

/**
 * 审批加班申请（通过/拒绝）
 */
export function approveOvertime(applicationId, status, remark) {
  return request({
    url: `/admin/overtime/${applicationId}/approve`,
    method: 'put',
    params: { applicationId, status, remark }
  })
}

/**
 * 批量审批加班申请
 */
export function batchApproveOvertime(data) {
  return request({
    url: '/admin/overtime/batch-approve',
    method: 'put',
    data
  })
}

/**
 * 根据 ID 查询加班申请详情
 */
export function getOvertimeById(id) {
  return request({
    url: `/admin/overtime/${id}`,
    method: 'get'
  })
}
