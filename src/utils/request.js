import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建 axios 实例
const request = axios.create({
    baseURL: '', // 我们在 vite.config.js 中配置了代理，所以这里留空
    timeout: 5000
})

// 请求拦截器：如果本地有 Token，就自动放到请求头里带给后端
request.interceptors.request.use(config => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers['token'] = token // 这里的 'token' 必须和后端拦截器里获取的 header 名字一致
    }
    return config
}, error => {
    return Promise.reject(error)
})

// 响应拦截器：统一处理后端的报错信息
request.interceptors.response.use(response => {
    return response.data
}, error => {
    ElMessage.error(error.response?.data?.message || '网络请求失败，请检查后端是否启动')
    return Promise.reject(error)
})

export default request