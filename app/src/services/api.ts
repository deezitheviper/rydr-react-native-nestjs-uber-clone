import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from '@/libs/auth-storage';
import axios, { AxiosError,create, InternalAxiosRequestConfig, isAxiosError } from 'axios'

const api = create({
    baseURL: process.env.EXPO_PUBLIC_API_URL,
    withCredentials: true
})

type RetirableRequestConfig = InternalAxiosRequestConfig & {
    _retry : boolean
}
let refreshPromise : Promise<string> | null = null;

let onAuthExpired: (() => void) | undefined;

export const setAuthExpiredHandler = (handler:() => void): void => {
    onAuthExpired = handler
}

api.interceptors.request.use(
    async(config) => {
        const token = await getAccessToken()
        if(token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    }
)

api.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
        const request = error.config as RetirableRequestConfig | undefined;
        const isLoginRefreshRequest = request?.url?.includes('auth/login') || request?.url?.includes('auth/refresh')

        if(error.response?.status !== 401 || !request || request._retry || isLoginRefreshRequest){
            return Promise.reject(error)
        }

        request._retry = true

        const storedToken = await getRefreshToken();
        if(!storedToken){
            await clearTokens()
            onAuthExpired?.()
            return Promise.reject(error)
        }
        try {
            if(!refreshPromise){
                
                refreshPromise =  axios.post(
                    `${api.defaults.baseURL}/auth/refresh`, {refreshToken:storedToken}
                ).then(async ({data}) => {
                    await saveTokens(data.accessToken,data.refreshToken)
                    return data.accessToken as string
                }).finally(() =>{
                    refreshPromise = null
                })
            }
            const accessToken = await refreshPromise
            request.headers.Authorization = `Bearer ${accessToken}`
            return api(request)
        } catch (refreshError) {
            if(isAxiosError(refreshError) && (refreshError.response?.status === 401 || refreshError.response?.status === 403)){
                await clearTokens()
                onAuthExpired?.()
            }
            return Promise.reject(refreshError)
        }
    }

)

export default api