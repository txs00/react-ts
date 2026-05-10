import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import storage from '@/utils/storage'

// -------------- 你的用户类型 --------------
interface UserInfo {
  _id: string
  username: string
  email: string
  token: string
}

// -------------- 状态结构 --------------
interface UserState {
  userInfo: UserInfo | null
  token: string | null
  isLogin: boolean
}

// -------------- 从本地读取 --------------
const localUser = storage.getLocal<UserState>('USER_INFO')

const initialState: UserState = localUser || {
  userInfo: null,
  token: null,
  isLogin: false
}

// -------------- 切片 --------------
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // 登录成功
    login: (state, action: PayloadAction<UserInfo>) => {
      state.userInfo = action.payload
      state.token = action.payload.token
      state.isLogin = true

      // 保存到本地
      storage.setLocal('USER_INFO', state)
    },

    // 退出登录
    logout: state => {
      state.userInfo = null
      state.token = null
      state.isLogin = false
      storage.removeLocal('USER_INFO')
    }
  }
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer
