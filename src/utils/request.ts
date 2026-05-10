import axios from 'axios'
import { message } from 'antd'
import storage from './storage'
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 1000 * 30,
  headers: {
    'Content-Type': 'application/json'
  }
})

request.interceptors.request.use(
  config => {
    const token = storage.getLocal('USER_INFO')?.token
    if (token) {
      config.headers.Authorization = `Bearer ` + token
    }
    return config
  },
  error => {
    return Promise.resolve(error)
  }
)

request.interceptors.response.use(
  response => {
    const res = response.data
    if (res.code !== 200) {
      message.error(res.msg || '请求出错')
      if (res.code === 403) {
        storage.removeLocal('USER_INFO')
      }
      return Promise.reject(new Error(res.msg || '请求失败'))
    }
    return res
  },
  error => {
    const res = error.response?.data
    message.error(res?.msg || '服务器异常')
    return Promise.reject(error)
  }
)
// 定义基础响应格式
interface baseResponse<T = any> {
  code: number
  data: T
  msg: string
  token?: string
}
const http = {
  /**
   * GET 请求 - 多用于查询数据
   * @param url 请求地址
   * @param params URL查询参数 可选
   * @param options axios额外配置 可选
   */
  get: <T = baseResponse>(
    url: string,
    params?: Record<string, unknown>,
    options?: Record<string, unknown>
  ): Promise<T> => {
    return request.get(url, { params, ...options })
  },
  /**
   * POST 请求 - 多用于新增、提交、登录
   * @param url 请求地址
   * @param data 请求体参数 可选
   * @param options axios额外配置 可选
   */
  post: <T = baseResponse>(
    url: string,
    data?: Record<string, unknown>,
    options?: Record<string, unknown>
  ): Promise<T> => {
    return request.post(url, data, options)
  },
  /**
   * PUT 请求 - 多用于修改/编辑数据
   * @param url 请求地址
   * @param data 请求体参数 可选
   * @param options axios额外配置 可选
   */
  put: <T = baseResponse>(
    url: string,
    data?: Record<string, unknown>,
    options?: Record<string, unknown>
  ): Promise<T> => {
    return request.put(url, data, options)
  },
  /**
   * DELETE 请求 - 多用于删除数据
   * @param url 请求地址
   * @param params URL查询参数 可选
   * @param options axios额外配置 可选
   */
  del: <T = baseResponse>(
    url: string,
    params?: Record<string, unknown>,
    options?: Record<string, unknown>
  ): Promise<T> => {
    return request.delete(url, { params, ...options })
  }
}

export default http
