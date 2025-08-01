import axios from "axios"

export const globalHeaders = () => {
    return {
        token: "",
        acc: ""
    };
};

/**
 * 初始化 axios， request 服务器请求插件
 */
export const baseUpload = import.meta.env.VITE_APP_BASE_URL
export let baseUrl = import.meta.env.VITE_APP_BASE_API || "/api"

const service = axios.create({
    baseURL:  baseUrl,
    timeout: 10000
})


//请求拦截器
service.interceptors.request.use(
    config => {
        config.headers['Content-Type'] = 'application/x-www-form-urlencoded'
        return config
    },
    error => {
        return Promise.reject(error)
    }
)


// 响应拦截器
service.interceptors.response.use(
    response => {
        const res: any = response.data
        if (res.code != 200) {
            if(res.code === 401 || res.code === 402){

            }
        }
        return res;
    },
    error => {
        return Promise.reject(error)
    }
)


export default service
