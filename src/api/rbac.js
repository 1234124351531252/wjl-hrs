import request from '@/utils/request'

/**
 * 获取所有角色
 */
export function getAllRoles() {
  return request({
    url: '/admin/rbac/roles',
    method: 'get'
  })
}

/**
 * 根据用户ID获取角色列表
 */
export function getRolesByUserId(userId) {
  return request({
    url: `/admin/rbac/roles/user/${userId}`,
    method: 'get'
  })
}

/**
 * 为用户分配角色
 */
export function assignRolesToUser(data) {
  return request({
    url: '/admin/rbac/roles/assign',
    method: 'post',
    data
  })
}

/**
 * 创建角色
 */
export function createRole(data) {
  return request({
    url: '/admin/rbac/roles',
    method: 'post',
    data
  })
}

/**
 * 更新角色
 */
export function updateRole(data) {
  return request({
    url: '/admin/rbac/roles',
    method: 'put',
    data
  })
}

/**
 * 删除角色
 */
export function deleteRole(roleId) {
  return request({
    url: `/admin/rbac/roles/${roleId}`,
    method: 'delete'
  })
}

/**
 * 获取所有权限
 */
export function getAllPermissions() {
  return request({
    url: '/admin/rbac/permissions',
    method: 'get'
  })
}

/**
 * 根据角色ID获取权限列表
 */
export function getPermissionsByRoleId(roleId) {
  return request({
    url: `/admin/rbac/permissions/role/${roleId}`,
    method: 'get'
  })
}

/**
 * 根据用户ID获取权限列表
 */
export function getPermissionsByUserId(userId) {
  return request({
    url: `/admin/rbac/permissions/user/${userId}`,
    method: 'get'
  })
}

/**
 * 为角色分配权限
 */
export function assignPermissionsToRole(data) {
  return request({
    url: '/admin/rbac/permissions/assign',
    method: 'post',
    data
  })
}

/**
 * 创建权限
 */
export function createPermission(data) {
  return request({
    url: '/admin/rbac/permissions',
    method: 'post',
    data
  })
}

/**
 * 更新权限
 */
export function updatePermission(data) {
  return request({
    url: '/admin/rbac/permissions',
    method: 'put',
    data
  })
}

/**
 * 删除权限
 */
export function deletePermission(permissionId) {
  return request({
    url: `/admin/rbac/permissions/${permissionId}`,
    method: 'delete'
  })
}