import * as SecureStore from 'expo-secure-store'

const ACCESS_TOKEN_KEY = "authKey"
const REFRESH_tOKEN_KEY = "refreshKey"


export async function saveTokens(accessToken:string, refreshToken:string): Promise<void>{
    await Promise.all([
        SecureStore.setItem(ACCESS_TOKEN_KEY, accessToken),
        SecureStore.setItem(REFRESH_tOKEN_KEY, refreshToken)
    ])
}

export async function getAccessToken() :Promise<string | null>{
    return SecureStore.getItemAsync(ACCESS_TOKEN_KEY)
}   

export async function getRefreshToken() :Promise<string | null>{
    return SecureStore.getItemAsync(REFRESH_tOKEN_KEY)
}  

export async function clearTokens() :Promise<void>{
    await Promise.all([
        SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
        SecureStore.deleteItemAsync(REFRESH_tOKEN_KEY)
    ])
}