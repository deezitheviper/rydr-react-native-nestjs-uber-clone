import { Redirect, Slot } from 'expo-router'
import useAuthStore from '../../../store/auth.store'

const Authlayout = () => {
    const isAuthenticated = useAuthStore(state => state.isAuthenticated)
    if(isAuthenticated) return <Redirect href="/(tabs)/home" />


  return (
    <Slot/>
  )
}

export default Authlayout