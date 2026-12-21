import { icons } from '@/constants'
import { DriverCardProps } from '@/types/type'
import { formatTime } from '@/utils/helper'
import { View, Text, Image, TouchableOpacity } from 'react-native'

const DriverCard = ({item,selected, setSelected}: DriverCardProps) => {

  return (
    <TouchableOpacity 
    onPress={setSelected}
    className={`${selected === item.id ? 'bg-general-600' : 'bg-white'} flex flex-row items-center justify-between rounded-xl p-3 gap-10 `}>
      <View className=' flex flex-row items-start justify-start gap-5'>
      <Image source={{uri: item.profileImageUrl}} className='rounded-full w-16 h-16' 
      />
      <View className='flex flex-col items-start justify-start gap-2'>
        <View className='flex flex-row items-center justify-center'>
        <Image source={icons.star} className='w-3.5 h-3.5'/>
        <Text className='text-sm font-JakartaMedium'>4</Text>
        </View>
        <View className='flex flex-row items-center justify-center '>
            <Image source={icons.dollar} className='w-4 h-4'/>
            <Text className='text-sm font-Jakarta ml-1 text-general-800'>
                {item.price}
            </Text>
             <Text className="text-sm font-JakartaRegular text-general-800 mx-1">
                        |
                    </Text>
            <Text className='text-sm font-Jakarta ml-1 text-general-800'>
                {formatTime(parseInt(`${item.time}`))} 
            </Text>
             <Text className="text-sm font-JakartaRegular text-general-800 mx-1">
                        |
                    </Text>
            <Text className='text-sm font-Jakarta ml-1 text-general-800'>
                {item.carSeats} seats
            </Text>
        </View>
      </View>
      </View>

      <Image source={{uri: item.carImageUrl}} className="w-16 h-16 rounded-full"  />
    </TouchableOpacity>
  )
}

export default DriverCard