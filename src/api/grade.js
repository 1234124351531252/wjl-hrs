import request from '@/utils/request'

/**
 * 分页查询职级列表
 */
export function getGradePage(params) {
  return request({
    url: '/admin/grade/page',
    method: 'get',
    params
  })
}

/**
 * 根据序列类型查询职级列表
 */
export function getGradeListBySequence(sequence) {
  return request({
    url: '/admin/grade/list',
    method: 'get',
    params: { sequence }
  })
}

/**
 * 查询所有职级列表
 */
export function getAllGrades() {
  return request({
    url: '/admin/grade/all',
    method: 'get'
  })
}

/**
 * 根据 ID 查询职级详情
 */
export function getGradeById(id) {
  return request({
    url: `/admin/grade/${id}`,
    method: 'get'
  })
}

/**
 * 创建职级
 */
export function createGrade(data) {
  return request({
    url: '/admin/grade',
    method: 'post',
    data
  })
}

/**
 * 更新职级
 */
export function updateGrade(data) {
  return request({
    url: '/admin/grade',
    method: 'put',
    data
  })
}

/**
 * 删除职级
 */
export function deleteGrade(id) {
  return request({
    url: `/admin/grade/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除职级
 */
export function batchDeleteGrade(ids) {
  return request({
    url: '/admin/grade/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 获取所有序列类型
 */
export function getSequences() {
  return request({
    url: '/admin/grade/sequences',
    method: 'get'
  })
}

/**
 * 获取职级级别枚举
 */
export function getLevels() {
  return request({
    url: '/admin/grade/levels',
    method: 'get'
  })
}
