import request from '@/utils/request'

/**
 * 分页查询调动记录列表
 */
export function getTransferPage(params) {
  return request({
    url: '/admin/employee/transfer/page',
    method: 'get',
    params: {
      pageNum: params.pageNum,
      pageSize: params.pageSize,
      name: params.name,
      phone: params.phone,
      departmentId: params.departmentId
    }
  })
}

/**
 * 新增调动记录
 */
export function createTransfer(data) {
  return request({
    url: '/admin/employee/transfer',
    method: 'post',
    data
  })
}

/**
 * 更新调动记录
 */
export function updateTransfer(data) {
  return request({
    url: '/admin/employee/transfer',
    method: 'put',
    data
  })
}

/**
 * 删除调动记录
 */
export function deleteTransfer(id) {
  return request({
    url: `/admin/employee/transfer/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除调动记录
 */
export function batchDeleteTransfer(ids) {
  return request({
    url: '/admin/employee/transfer/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 获取调动类型枚举
 */
export function getTransferTypes() {
  return request({
    url: '/admin/employee/transfer/types',
    method: 'get'
  })
}

/**
 * 取消调动
 */
export function cancelTransfer(id) {
  return request({
    url: `/admin/employee/transfer/cancel/${id}`,
    method: 'post'
  })
}

/**
 * 获取调动记录详情
 */
export function getTransferById(id) {
  return request({
    url: `/admin/employee/transfer/${id}`,
    method: 'get'
  })
}
