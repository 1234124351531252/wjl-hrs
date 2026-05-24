import request from '@/utils/request'

/**
 * 获取部门树形结构
 */
export function getDepartmentTree() {
  return request({
    url: '/admin/department/company-dept-tree',
    method: 'get'
  })
}

/**
 * 查询部门列表
 */
export function getDepartmentList(params) {
  return request({
    url: '/admin/department/list',
    method: 'get',
    params
  })
}

/**
 * 查询所有部门列表
 */
export function getAllDepartments() {
  return request({
    url: '/admin/department/all',
    method: 'get'
  })
}

/**
 * 创建部门
 */
export function createDepartment(data) {
  return request({
    url: '/admin/department',
    method: 'post',
    data
  })
}

/**
 * 更新部门
 */
export function updateDepartment(data) {
  return request({
    url: '/admin/department',
    method: 'put',
    data
  })
}

/**
 * 删除部门
 */
export function deleteDepartment(id) {
  return request({
    url: `/admin/department/${id}`,
    method: 'delete'
  })
}

/**
 * 移动部门
 */
export function moveDepartment(departmentId, newParentId) {
  return request({
    url: '/admin/department/move',
    method: 'post',
    params: {
      departmentId,
      newParentId
    }
  })
}

/**
 * 自动排序
 */
export function autoSortDepartments(parentId) {
  return request({
    url: '/admin/department/auto-sort',
    method: 'post',
    params: {
      parentId
    }
  })
}

/**
 * 批量删除部门
 */
export function batchDeleteDepartments(ids) {
  return request({
    url: '/admin/department/batch',
    method: 'delete',
    data: ids
  })
}

/**
 * 同步员工数量
 */
export function syncEmployeeCount() {
  return request({
    url: '/admin/department/sync-employee-count',
    method: 'post'
  })
}

/**
 * 获取部门详情
 */
export function getDepartmentById(id) {
  return request({
    url: `/admin/department/${id}`,
    method: 'get'
  })
}

/**
 * 初始化总公司
 */
export function initHeadOffice() {
  return request({
    url: '/admin/department/init-head-office',
    method: 'post'
  })
}

/**
 * 查询公司列表
 */
export function getCompanyList() {
  return request({
    url: '/admin/department/companies',
    method: 'get'
  })
}

/**
 * 根据公司 ID 查询部门列表
 */
export function getDepartmentListByCompany(companyId) {
  return request({
    url: '/admin/department/list-by-company',
    method: 'get',
    params: { companyId }
  })
}

/**
 * 获取公司 - 部门树形结构
 */
export function getCompanyDepartmentTree() {
  return request({
    url: '/admin/department/company-dept-tree',
    method: 'get'
  })
}
