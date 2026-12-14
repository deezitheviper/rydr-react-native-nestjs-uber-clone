import { View, Text, Image } from 'react-native'
import CustomButton from './CustomButton'
import { icons } from '@/constants'
import { useState } from 'react'
import { statusCodes } from '@react-native-google-signin/google-signin'
import { GoogleSignin } from '@/libs/google-auth'
import ErrorDialog from './ErrorDialog'
import api from '@/services/api'
import { saveTokens } from '@/libs/auth-storage'
import { router } from 'expo-router'


const OAuth = () => {
        const [error, setError] = useState({
          visible:false,
          message:"",
          title:""
        })

       const googleSignin = async () => {
          try {
              await GoogleSignin.hasPlayServices({
                  showPlayServicesUpdateDialog: true
              })
  
              await GoogleSignin.signOut()
              const response = await GoogleSignin.signIn()
  
              if(response.type !== 'success') return
  
              const {idToken} = response.data
  
              if(!idToken){
                  setError({visible:true, message:"Google signin failed, try again",title:"Google Login Error"})
                  return
              }
  
              const res = await api.post('/auth/google', {idToken})
              const {accessToken, refreshToken} = res.data
              await saveTokens(accessToken, refreshToken)
              router.replace('/(tabs)/home')
          } catch (error:any) {
            console.log(error)
              if (error?.code === statusCodes.IN_PROGRESS) {
                  return;
              }
  
        if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
          setError({
            visible: true,
            title: 'Google Play Services Required',
            message: 'Please update or enable Google Play Services and try again.',
          });
          return;
        }
        
  
         setError({
            visible: true,
            title: 'Google Login Failed',
            message:  error?.response?.data?.message ||
            error?.message ||
            'Something went wrong while signing in with Google.'
          });
          }
        }

  return (
    <View className='p-5'>
    <View className='flex flex-row justify-center items-center  gap-x-3'>
        <View className='flex-1 h-[1px] bg-general-100' />
      <Text className='text-lg '>Or</Text>
      <View className='flex-1 h-[1px] bg-general-100' />
    </View>
    <CustomButton
        title='Login with Google'
        className='mt-5 w-full shadow-none'
        bgVariant='outline'
        textVariant='primary'
        IconLeft={() => (
          <Image source={icons.google}
          resizeMode='contain'
          className='w-5 h-5 mx-2'
          />
        )}
        onPress={googleSignin}
    />
    <ErrorDialog
      title={error.title}
      message={error.message}
      visible={error.visible}
      onClose={() => setError({visible:false,message:"", title:""})}
    />
    </View>
  )
}

export default OAuth