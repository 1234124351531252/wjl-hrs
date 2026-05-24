import request from '@/utils/request'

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
