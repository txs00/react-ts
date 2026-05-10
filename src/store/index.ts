import { configureStore } from '@reduxjs/toolkit'
import { useSelector, useDispatch } from 'react-redux'
import userReducer from './slices/userSlice'

export const store = configureStore({
  reducer: {
    user: userReducer
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware({ serializableCheck: false })
})
// 定义获取的state类型
export type RootState = ReturnType<typeof store.getState>
// 定义提交方法类型
export type AppDispatch = typeof store.dispatch

// 定义获取数据方法
export const useAppSelector = useSelector.withTypes<RootState>()
// 定义修改数据方法
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()

export default store
