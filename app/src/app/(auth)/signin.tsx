import CustomButton from '@/components/CustomButton'
import FormInput from '@/components/forms/FormInput'
import PasswordInput from '@/components/forms/PasswordInput'
import OAuth from '@/components/GAuth'
import { icons, images } from '@/constants'
import { signinSchema, SigninType } from '@/schema/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, router } from 'expo-router'
import { Controller, useForm } from 'react-hook-form'
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Image, TouchableOpacity } from 'react-native'
import { useMutation } from '@tanstack/react-query'
import api from '@/services/api'
import getErrorMessage from '@/utils/getErrorMessage'
import { useState } from 'react'
import ErrorDialog from '@/components/ErrorDialog'
import { saveTokens } from '@/libs/auth-storage'
import useAuthStore from '../../../store/auth.store'

const Signin = () => {

     const getProfile = useAuthStore(state => state.fetchUser)

      const {control, handleSubmit, formState:{errors}} = useForm<SigninType>({
          resolver: zodResolver(signinSchema),
          defaultValues:{
              email:"",
              password:"",
          }
      })

      const [error, setError] = useState({
        visible:false,
        message:""
      })

      const mutation = useMutation({
          mutationFn: async (data:SigninType) => {
              return api.post('auth/login', data)
          }
      })
      const signin = async (data:SigninType) => {
          try {
              const res = await mutation.mutateAsync(data)
              const {accessToken, refreshToken} = res.data
              await saveTokens(accessToken,refreshToken)
              await getProfile()
              router.replace('/(tabs)/home')
          } catch (error:any) {
                const msg = getErrorMessage(error)
                setError({message:msg,visible:true})
          }
      }
      
      
  return (
   <KeyboardAvoidingView 
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
            >

        <ScrollView 
        className="flex-1 bg-white"
        contentContainerClassName="pb-40"
        showsVerticalScrollIndicator={false}
        >
            <View>
                <View className=" w-full h-[250px]">
                    <Image source={images.signUpCar} className="z-0 w-full h-[250px]" />
                    <Text className="text-2xl  text-black font-JakartaBold  bottom-5 left-5">
                        Welcome 👋
                    </Text>
                </View>
                <View className="mt-10 p-5 gap-5">


                <Controller
                    control={control}
                    name="email"
                    render={({field:{value,onBlur,onChange}}) => (
                        <FormInput
                            label="Email"
                            placeholder="Enter your email"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            autoCapitalize="none"
                            keyboardType="email-address"
                            icon={icons.email}
                            error={errors.email?.message}
                            autoCorrect={false}
                            />

                    )}
                />

                <Controller
                    control={control}
                    name="password"
                    render={({field:{value,onBlur,onChange}}) => (
                        <PasswordInput
                            label="Password"
                            placeholder="Enter your password"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            icon={icons.lock}
                            error={errors.email?.message}
                            />

                    )}
                />

                    <TouchableOpacity className='items-end' onPress={() => router.push('/(auth)/forgot-password')}>
                        <Text className='text-sm text-primary-500 font-JakartaMedium'>Forgot Password?</Text>
                    </TouchableOpacity>
    

                <CustomButton
                    title="Sign in"
                    onPress={() => {void handleSubmit(signin)()}}
                    className="mt-6"
                    loading={mutation.isPending}
                />

                </View>
                <OAuth/>

            <View className="w-full items-center mt-5">
                <Text  className="text-lg  text-general-200 mt-10">
                        Don&apos;t have an account?   
                    </Text>
                <Link href="/(auth)/signup">
                    <Text className="text-primary-500 ml-4 ">{" "} Sign up</Text>
                </Link>
                </View>
            </View>

        </ScrollView>
  
  <ErrorDialog
    visible={error.visible}
    message={error.message}
    onClose={() => setError({message:"", visible:false})}
/>
                    </KeyboardAvoidingView>
  )
}

export default Signin