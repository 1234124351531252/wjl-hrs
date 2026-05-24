import store from '@/store'

/**
 * 权限自定义指令
 * 用法: v-permission="['employee:entry']"
 */
export default {
  inserted(el, binding) {
    const { value } = binding
    const permissions = store.getters.permissions || []
    
    if (value && value instanceof Array && value.length > 0) {
      const hasPermission = permissions.some(permission => {
        return value.includes(permission)
      })
      
      if (!hasPermission) {
        // 没有权限，移除元素
        el.parentNode && el.parentNode.removeChild(el)
      }
    } else {
      throw new Error(`需要权限编码数组！例如: v-permission="['employee:entry']"`)
    }
  }
}
