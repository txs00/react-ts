/**
 * 纯封装：localStorage + sessionStorage
 * 不依赖任何框架，不碰 Redux
 * 安全、简单、不报错
 */

const storage = {
  // ==================== localStorage ====================
  // 设置本地存储
  setLocal(key: string, value: any) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.error('设置本地存储失败', e)
    }
  },
  // 获取本地存储
  getLocal<T = any>(key: string): T | null {
    try {
      const value = localStorage.getItem(key)
      if (!value) return null
      return JSON.parse(value)
    } catch (e) {
      console.log('获取本地存储失败', e)
      return null
    }
  },
  // 移除本地存储
  removeLocal(key: string) {
    localStorage.removeItem(key)
  },
  // 清空本地存储
  clearLocal() {
    localStorage.clear()
  },

  // ==================== sessionStorage ====================

  // 设置会话存储
  setSession(key: string, value: any) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.error('设置会话存储失败', e)
    }
  },

  // 获取会话存储
  getSession<T = any>(key: string): T | null {
    try {
      const value = sessionStorage.getItem(key)
      if (!value) return null
      return JSON.parse(value)
    } catch (e) {
      console.log('获取会话存储失败', e)
      return null
    }
  },

  // 移除会话存储
  removeSession(key: string) {
    sessionStorage.removeItem(key)
  },

  // 清空会话存储
  clearSession() {
    sessionStorage.clear()
  }
}

export default storage
