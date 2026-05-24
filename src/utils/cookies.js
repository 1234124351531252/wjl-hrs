import Cookies from 'js-cookie'

const TokenKey = 'admin_token'
const UserInfoKey = 'user_info'

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}

export function removeToken() {
  return Cookies.remove(TokenKey)
}

export function getUserInfo() {
  const userInfoStr = Cookies.get(UserInfoKey)
  if (userInfoStr) {
    try {
      return JSON.parse(userInfoStr)
    } catch (e) {
      return null
    }
  }
  return null
}

export function setUserInfo(userInfo) {
  return Cookies.set(UserInfoKey, JSON.stringify(userInfo))
}

export function removeUserInfo() {
  return Cookies.remove(UserInfoKey)
}

export function getStoreId() {
  return Cookies.get('store_id')
}

export function setStoreId(storeId) {
  return Cookies.set('store_id', storeId)
}

export function removeStoreId() {
  return Cookies.remove('store_id')
}
