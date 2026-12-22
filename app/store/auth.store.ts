import { User } from "@/types/type";
import {create} from 'zustand';
import api, { setAuthExpiredHandler } from '@/services/api'
import { clearTokens, getAccessToken, getRefreshToken } from "@/libs/auth-storage";
import getErrorMessage from "@/utils/getErrorMessage";
import { isAxiosError } from "axios";

interface AuthState{
    isAuthenticated: boolean;
    user: User | null;
    loading: boolean;

    setUser: (user:User|null) => void;
    setIsAuthenticated: (value:boolean) => void;
    setLoading: (loading:boolean) => void;
    
    fetchUser: () => Promise<void>;
    logout: () => Promise<void>;

}

const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    user: null,
    loading:true,

    setUser: (user:User|null) => set({user}),
    setIsAuthenticated: (value:boolean) => set({isAuthenticated:value}),
    setLoading: (loading:boolean) => set({loading}),

    fetchUser: async () => {
        set({loading:true})
        try {
            const [accessToken, refreshToken] = await Promise.all([
                getAccessToken(),getRefreshToken()
            ])
          
            if(!accessToken && !refreshToken){
                set({user:null, isAuthenticated:false})
                return
            }
            const res = await api.get('auth/profile')
            set({user:res.data,isAuthenticated:true})
        } catch (error: unknown) {
            if (isAxiosError(error)) {
                console.log(error.response?.status, error.response?.data)
            } else {
                console.log(error)
            }
            console.log(getErrorMessage(error))
            set({user:null, isAuthenticated:false})
        }finally{
            set({loading:false})
        }
    },
    logout: async () => {
        await api.post('auth/logout')
        await clearTokens()
        set({user:null,isAuthenticated:false})
    }
}))

setAuthExpiredHandler(() => {
    useAuthStore.setState({user:null, isAuthenticated:false, loading:false})
})

export default useAuthStore