import axios from 'axios'
import { Message, MessageBox } from 'element-ui'
import { getToken, removeToken, removeUserInfo } from '@/utils/cookies'

const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API || '/api',
  timeout: 15000
})

service.interceptors.request.use(
  config => {
    const token = getToken()
    console.log('请求拦截器 - token:', token ? token.substring(0, 20) + '...' : 'null')
    if (token) {
      // 后端需要的是 'authentication' 而不是 'Authorization'
      config.headers['authentication'] = token
      console.log('已设置请求头 authentication')
    } else {
      console.warn('未找到 token')
    }
    console.log('请求头:', config.headers)
    return config
  },
  error => {
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  response => {
    const res = response.data
    
    // 后端返回的 code 是字符串 "0" 表示成功，"500" 等表示失败
    if (res.code !== '0' && res.code !== 0 && res.code !== 1) {
      if (res.code === 50008 || res.code === 50012 || res.code === 50014) {
        MessageBox.confirm(
          '登录状态已过期，请重新登录',
          '提示',
          {
            confirmButtonText: '重新登录',
            cancelButtonText: '取消',
            type: 'warning'
          }
        ).then(() => {
          removeToken()
          removeUserInfo()
          // 跳转到登录页
          window.location.href = '/login'
        })
        return Promise.reject(new Error(res.msg || 'Error'))
      } else {
        Message.error(res.msg || '请求失败')
        return Promise.reject(new Error(res.msg || 'Error'))
      }
    } else {
      return res
    }
  },
  error => {
    console.error('响应错误:', error)
    
    // 如果是取消请求，不显示错误
    if (axios.isCancel(error)) {
      console.log('请求已取消:', error.message)
      return Promise.reject(error)
    }
    
    let message = '请求失败，请稍后重试'
    
    if (error.response) {
      switch (error.response.status) {
        case 400:
          message = '请求参数错误'
          break
        case 401:
          message = '登录状态已过期，请重新登录'
          // token 过期，清除本地数据并跳转登录页
          removeToken()
          removeUserInfo()
          // 跳转到登录页
          window.location.href = '/login'
          break
        case 403:
          message = '拒绝访问'
          break
        case 404:
          message = '请求地址不存在'
          break
        case 500:
          message = '服务器内部错误'
          break
        default:
          message = `连接错误${error.response.status}`
      }
    } else if (error.message.includes('timeout')) {
      message = '请求超时'
    } else if (error.message.includes('Network')) {
      message = '网络连接失败'
    } else if (error.message.includes('cancel')) {
      // 忽略取消请求的错误
      return Promise.reject(error)
    }
    
    // 如果不是 401 错误，显示错误提示
    if (error.response?.status !== 401) {
      Message.error(message)
    }
    return Promise.reject(error)
  }
)

export default service
