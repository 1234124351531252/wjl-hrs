import request from '@/utils/request'

/**
 * 发送验证码
 * @param {Object} data - 包含手机号的数据
 * @param {string} data.phone - 手机号
 * @returns {Promise}
 */
export function sendCaptcha(data) {
  return request({
    url: '/user/captcha/send',
    method: 'post',
    data
  })
}

/**
 * 验证验证码
 * @param {string} phone - 手机号
 * @param {string} captcha - 验证码
 * @returns {Promise}
 */
export function verifyCaptcha(phone, captcha) {
  return request({
    url: '/user/captcha/verify',
    method: 'post',
    params: { phone, captcha }
  })
}

/**
 * 用户注册
 * @param {Object} data - 注册数据
 * @param {string} data.phone - 手机号
 * @param {string} data.password - 密码
 * @param {string} data.captcha - 验证码
 * @returns {Promise}
 */
export function register(data) {
  return request({
    url: '/user/user/register',
    method: 'post',
    data
  })
}
