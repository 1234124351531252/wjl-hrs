import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

// 用于标记是否已获取权限（需要在 store 外部管理，避免循环依赖）
let hasGetPermission = false

export function getHasGetPermission() {
  return hasGetPermission
}

export function setHasGetPermission(value) {
  hasGetPermission = value
}

export function resetPermissionState() {
  hasGetPermission = false
  console.log('权限状态已重置')
}

export default new Vuex.Store({
  state: {
    token: '',
    userInfo: null,
    permissions: [] // 用户权限列表
  },
  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_USER_INFO: (state, userInfo) => {
      state.userInfo = userInfo
    },
    SET_PERMISSIONS: (state, permissions) => {
      state.permissions = permissions
    }
  },
  actions: {
    setToken({ commit }, token) {
      commit('SET_TOKEN', token)
    },
    setUserInfo({ commit }, userInfo) {
      commit('SET_USER_INFO', userInfo)
    },
    resetToken({ commit }) {
      commit('SET_TOKEN', '')
      commit('SET_USER_INFO', null)
      commit('SET_PERMISSIONS', [])
    }
  },
  getters: {
    token: state => state.token,
    userInfo: state => state.userInfo,
    permissions: state => state.permissions
  }
})
