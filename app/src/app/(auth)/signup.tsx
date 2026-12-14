import { icons, images } from "@/constants";
import { View, Text, ScrollView, Image, KeyboardAvoidingView, Platform } from "react-native";
import {Controller, useForm} from 'react-hook-form'
import { signupSchema, SignupType } from "@/schema/auth.schema";
import {zodResolver} from '@hookform/resolvers/zod'
import FormInput from "@/components/forms/FormInput";
import PasswordInput from "@/components/forms/PasswordInput";
import CustomButton from "@/components/CustomButton";
import { useMutation } from "@tanstack/react-query";
import { Link, router } from "expo-router";
import OAuth from "@/components/GAuth";
import api from "@/services/api";
import { useState } from "react";
import getErrorMessage from "@/utils/getErrorMessage";
import ErrorDialog from "@/components/ErrorDialog";



const Signup = () => {
    const {control, handleSubmit, formState:{errors}} = useForm<SignupType>({
        resolver: zodResolver(signupSchema),
        defaultValues:{
            name:"",
            email:"",
            password:"",
            confirmPassword:""
        }
    })
    const [error, setError] = useState({
        visible:false,
        message:""
    })

    const mutation = useMutation({
        mutationFn: async (data:Partial<SignupType>) => {
            return api.post('auth/signup',data)
        }
    })
    const signup = async (data:SignupType) => {
        const {confirmPassword,...otherData} = data
        try {
            const res = await mutation.mutateAsync(otherData)
            router.replace({pathname:'/(auth)/verify-email',params:{email:res.data.email}})
        } catch (error:any) {
            console.log(error.response,error.config)
            const msg = getErrorMessage(error)
            setError({visible:true,message:msg})
        }
    }
    return (
        <>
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
                        Create Your Account
                    </Text>
                </View>
                <View className="mt-10 p-5 gap-5">
                <Controller
                    control={control}
                    name="name"
                    render={({field:{value,onBlur,onChange}}) => (
                        <FormInput
                            label="Name"
                            placeholder="Enter your name"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            autoCapitalize="words"
                            icon={icons.person}
                            error={errors.name?.message}
                            autoCorrect={false}
                            />

                    )}
                />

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
                            error={errors.password?.message}
                            />

                    )}
                />

                <Controller
                    control={control}
                    name="confirmPassword"
                    render={({field:{value,onBlur,onChange}}) => (
                        <PasswordInput
                            label="Confirm Password"
                            placeholder="Confirm your password"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            icon={icons.lock}
                            error={errors.confirmPassword?.message}
                            />

                    )}
                />

                <CustomButton
                    title="Sign up"
                    onPress={() => {void handleSubmit(signup)()}}
                    className="mt-6"
                    loading={mutation.isPending}
                />

                </View>
                <OAuth/>



            <View className="w-full items-center mt-5">
                <Link href="/(auth)/signin" className="text-lg  text-general-200 mt-10">
                    <Text >
                        Already have an account?   
                    </Text>
                    <Text className="text-primary-500 ml-4 ">{" "} Log In</Text>
                </Link>
                </View>
            </View>

        </ScrollView>

                    </KeyboardAvoidingView>
                    <ErrorDialog
                        visible={error.visible}
                        message={error.message}
                        onClose={() => setError({visible:false,message:""})}
                    />
                    </>
    );
};

export default Signup;
