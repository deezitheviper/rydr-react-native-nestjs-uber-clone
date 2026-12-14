import { useState } from 'react';
import { View, Text, TextInputProps, Image, TextInput, TouchableOpacity } from 'react-native'

interface PasswordInputProps extends TextInputProps{
    label:string;
    error?:string;
    icon:any
}

const PasswordInput = ({label,error,icon,...props}:PasswordInputProps) => {
    const [showPass, setShowPassword] = useState(false)

  return (
       <View className='mt-4 flex-1'>
      <Text className='text-lg font-JakartaSemiBold mb-3'>{label}</Text>
      <View className={`flex w-full relative flex-row items-center justify-start  border-neutral-100 bg-neutral-100 rounded-full
      border neutral-100 focus:border-primary-500
      `}>
        <Image source={icon} resizeMode="contain" className='size-6 ml-4' />
        <TextInput
            {...props}
            secureTextEntry={!showPass}
            className='bg-transparent p-4 w-full'
        />
   
   
        <TouchableOpacity className='absolute right-5' onPress={() => setShowPassword(!showPass)}>
        <Text className=' text-xs font-JakartaSemiBold text-neutral-500'>
           {showPass? "HIDE" : "SHOW" }
        </Text>  
        </TouchableOpacity>
       
    
      </View>
              {error && 
        <Text className='text-sm text-red-500 font-JakartaMedium mt-2 ml-1'>
            {error}
        </Text>
        }
    </View>
  )
}

export default PasswordInput