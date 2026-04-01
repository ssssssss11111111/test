import axios from 'axios'
import { CONFIG } from "@/config/index.js"
import router from "@/router/index.js"
import { ElMessage } from 'element-plus'
import { localGet_Str, localRemove } from '@/utils'
import qs from 'qs'

// 添加请求拦截器
axios.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    // config.withCredentials = false
    // config.headers.Authorization = "yyyyyyyyyyyyyyyyyyyyyy"
    // 添加时间戳在请求当中
    if (config.method == "get") {
        // 解决缓存
        let timeStamp = (new Date()).getTime()
        // 有灭有params
        if (config.params) {
            // 说明本身是有params配置的
            config.params.timeStamp = timeStamp
        } else {
            config.params = {
                timeStamp: timeStamp
            }
        }
    }
    
    let TokenValue = ""
    try {
        TokenValue = window.localStorage.getItem(CONFIG.TOKEN_NAME)
    } catch (error) {
        TokenValue = ""
        console.warn('无法访问localStorage:', error)
    }
    
    if (TokenValue == "" || TokenValue == null) {
        config.headers[CONFIG.TOKEN_HEADER_NAME] = ""
    } else {
        config.headers[CONFIG.TOKEN_HEADER_NAME] = TokenValue
    }
    return config;
}, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加响应拦截器
axios.interceptors.response.use(function (response) {
    // 2xx 范围内的状态码都会触发该函数。
    // 对响应数据做点什么
    // 判断相应状态码是否正常
console.log("response",response)
    if (response.status === 200) {
        if (response.data.code == undefined) {
            ElMessage({
                message: response.data.msg || "响应数据格式错误",
                type: "error"
            })
            return Promise.reject(response.data.msg || "响应数据格式错误");
        } else if (response.data.code != 0) {
            if (response.data.msg == undefined || response.data.msg == "") {
                response.data.msg = "服务内部异常"
            }
            ElMessage({
                message: response.data.msg,
                type: "error"
            })
            return Promise.reject(response.data.msg);
        }
        return Promise.resolve(response)
    } else if (response.status === 401) {
        // 说明我们的token已经失效了
        // 调整到登录页
    }

    return response;
}, function (error) {
    // 对响应错误做些处理
    if (error.response) {
        console.log('Error status:', error.response.status); // 输出错误状态码
        console.log('Error message:', error.response.data);   // 输出错误消息
        
        if (error.response.status == 401) {
            if (error.response.data != undefined) {
                if (error.response.data.message != undefined) {
                    if (error.response.data.message == "JWT token invalid" ||
                        error.response.data.message == "failed to verify jwt"
                    ) {
                        ElMessage({
                            message: "登录失效",
                            type: "error"
                        })

                        // 重新登录
                        try {
                            localRemove(CONFIG.TOKEN_NAME)
                        } catch (e) {
                            console.warn('清除token失败:', e)
                        }
                        
                        // 更安全的路由跳转
                        if (router && typeof router.push === 'function') {
                            router.push("/login").catch(err => {
                                console.log('路由跳转失败:', err)
                            })
                        }
                        return Promise.reject("登录失效")
                    }
                }
            }
        }
        // 如果响应存在，说明服务器返回了错误状态码
    } else if (error.request) {
        // 如果请求存在，但没有收到响应，说明请求发生了错误
        console.log('Request error:', error.request);
        ElMessage({
            message: "网络请求失败，请检查网络连接",
            type: "error"
        })
    } else {
        // 其他未知错误
        console.log('Error:', error.message);
        ElMessage({
            message: "请求配置错误: " + (error.message || "未知错误"),
            type: "error"
        })
    }
    
    return Promise.reject(error);
});

const request = (url = '', data = {}, method = "get", headerType = 0, timeout = 10000) => {
    console.log("data ", data, url)

    if (data.timeStamp == undefined) {
        data.timeStamp = (new Date()).getTime();
    }
    
    try {
        let userinfo = localGet_Str("userinfo")
        data.userid = userinfo?.userid || ""
    } catch (error) {
        data.userid = ""
        console.warn('获取用户信息失败:', error)
    }
    
    let headers = {
        'Content-Type': 'application/json;charset=UTF-8'
    }
    //0 json, 1: form data

    return new Promise((resolve, reject) => {
        // GET POST 
        const methodLower = method.toLowerCase()
        if (methodLower === 'get') {
            axios({
                method: methodLower,
                params: data,
                timeout: timeout,
                url: url,
            }).then((response) => {
                // 能正常拿到数据
                resolve(response)
            }).catch((error) => {
                reject(error)
            })
        } else if (methodLower === "post") {
            if (headerType == 1) {
                headers = {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
                
                axios({
                    method: methodLower,
                    data: data,
                    timeout: timeout,
                    url: url,
                    transformRequest: [function (data, headers) {
                        // 去除post请求默认的Content-Type
                        delete headers.post['Content-Type']
                        return data
                    }],
                }).then((response) => {
                    // 能正常拿到数据
                    resolve(response)
                }).catch((error) => {
                    reject(error)
                })
            } else {
                axios({
                    method: methodLower,
                    data: data,
                    timeout: timeout,
                    url: url,
                    headers: headers,
                }).then((response) => {
                    // 能正常拿到数据
                    resolve(response)
                }).catch((error) => {
                    reject(error)
                })
            }
        }
    })
}

export default request