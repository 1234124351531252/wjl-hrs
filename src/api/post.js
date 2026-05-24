import request from '@/utils/request'

/**
 * 分页查询岗位列表
 */
export function getPostPage(params) {
  return request({
    url: '/admin/post/page',
    method: 'get',
    params
  })
}

/**
 * 根据类别和岗位族查询岗位列表
 */
export function getPostList(categoryId, familyId) {
  return request({
    url: '/admin/post/list',
    method: 'get',
    params: { categoryId, familyId }
  })
}

/**
 * 查询所有岗位列表
 */
export function getAllPosts() {
  return request({
    url: '/admin/post/all',
    method: 'get'
  })
}

/**
 * 根据 ID 查询岗位详情
 */
export function getPostById(id) {
  return request({
    url: `/admin/post/${id}`,
    method: 'get'
  })
}

/**
 * 创建岗位
 */
export function createPost(data) {
  return request({
    url: '/admin/post',
    method: 'post',
    data
  })
}

/**
 * 更新岗位
 */
export function updatePost(data) {
  return request({
    url: '/admin/post',
    method: 'put',
    data
  })
}

/**
 * 删除岗位
 */
export function deletePost(id) {
  return request({
    url: `/admin/post/${id}`,
    method: 'delete'
  })
}

/**
 * 批量删除岗位
 */
export function batchDeletePost(ids) {
  return request({
    url: '/admin/post/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 获取岗位类别树
 */
export function getCategoryTree() {
  return request({
    url: '/admin/post/category-tree',
    method: 'get'
  })
}

/**
 * 获取岗位族列表
 */
export function getFamilyList() {
  return request({
    url: '/admin/post/family-list',
    method: 'get'
  })
}

/**
 * 获取职级序列枚举
 */
export function getSequences() {
  return request({
    url: '/admin/post/sequences',
    method: 'get'
  })
}
