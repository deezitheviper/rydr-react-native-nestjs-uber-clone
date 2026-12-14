import CustomButton from '@/components/CustomButton'
import ErrorDialog from '@/components/ErrorDialog'
import FormInput from '@/components/forms/FormInput'
import { icons, images } from '@/constants'
import { ForgotPassType, forgotPasswordSchema } from '@/schema/auth.schema'
import api from '@/services/api'
import getErrorMessage from '@/utils/getErrorMessage'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { router } from 'expo-router'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { View, Text, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native'


const ForgotPassword = () => {
    const {control,handleSubmit,formState:{errors}} = useForm<ForgotPassType>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues:{
            email:""
        }
    })

    const [error, setError] = useState({
        message:"",
        visible:false
    })

    const mutation = useMutation({
        mutationFn: (email:string) => {
            return api.post('auth/forgot-password',{email})
        }
    })

    const forgotPass = async (data:ForgotPassType) => {
        try {
            await mutation.mutateAsync(data.email)
            router.push({pathname: '/(auth)/verify-email', 
                  params:{email:data.email.trim().toLowerCase(), mode:'password-reset'}
            })
        } catch (error) {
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
                       Forgot Password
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

   
                <CustomButton
                    title="Forgot Password"
                    onPress={() => {void handleSubmit(forgotPass)()}}
                    className="mt-6"
                    loading={mutation.isPending}
                />
                
                </View>
                </View>
                </ScrollView>
                <ErrorDialog visible={error.visible} message={error.message} onClose={() => setError({visible:false,message:""})} />

                </KeyboardAvoidingView>
                    
  )
}

export default ForgotPassword