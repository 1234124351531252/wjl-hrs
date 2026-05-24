import request from '@/utils/request'

// 获取待审批的请假列表
export function getPendingLeaves() {
  return request({
    url: '/user/leave/pending',
    method: 'get'
  })
}

// 获取我的请假列表
export function getMyLeaves() {
  return request({
    url: '/user/leave/list',
    method: 'get'
  })
}

// 获取请假详情
export function getLeaveDetail(id) {
  return request({
    url: `/user/leave/${id}`,
    method: 'get'
  })
}

// 审批请假申请
export function approveLeave(id, status, remark) {
  return request({
    url: `/user/leave/${id}/approve`,
    method: 'put',
    params: { status, remark }
  })
}

// 撤销请假申请
export function cancelLeave(id) {
  return request({
    url: `/user/leave/${id}/cancel`,
    method: 'put'
  })
}

// 获取待审批的加班列表
export function getPendingOvertimes() {
  return request({
    url: '/admin/overtime/pending',
    method: 'get'
  })
}

// 获取我的加班列表
export function getMyOvertimes(params) {
  return request({
    url: '/user/overtime/list',
    method: 'get',
    params
  })
}

// 获取加班详情
export function getOvertimeDetail(id) {
  return request({
    url: `/admin/overtime/${id}`,
    method: 'get'
  })
}

// 审批加班申请
export function approveOvertime(id, status, remark) {
  return request({
    url: `/admin/overtime/${id}/approve`,
    method: 'put',
    params: { status, remark }
  })
}

// ==================== 管理端请假审批 API ====================

// 分页获取待审批的请假列表
export function getPendingLeavesPage(params) {
  return request({
    url: '/admin/leave/pending/page',
    method: 'get',
    params
  })
}

// 获取所有待审批的请假列表（不分页）
export function getAllPendingLeaves() {
  return request({
    url: '/admin/leave/pending/list',
    method: 'get'
  })
}

// 审批请假申请（通过/拒绝）
export function adminApproveLeave(id, status, remark) {
  return request({
    url: `/admin/leave/${id}/approve`,
    method: 'put',
    params: { status, remark }
  })
}

// 批量审批请假申请
export function batchApproveLeaves(data) {
  return request({
    url: '/admin/leave/batch-approve',
    method: 'put',
    data
  })
}

// 获取请假详情（管理端）
export function getLeaveDetailAdmin(id) {
  return request({
    url: `/admin/leave/${id}`,
    method: 'get'
  })
}
