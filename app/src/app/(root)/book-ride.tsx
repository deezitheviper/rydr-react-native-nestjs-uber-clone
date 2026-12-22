import { View, Text, Image } from 'react-native'
import RideLayout from '@/components/RideLayout'
import { icons } from '@/constants'
import { useDriverStore, useLocationStore } from '../../../store/location.store'
import { StripeProvider } from '@stripe/stripe-react-native';
import Payment from '@/components/Payment'
import { formatTime } from '@/utils/helper';

const BookRide = () => {
    const userAddress = useLocationStore(state => state.userAddress)
    const destinationAddress = useLocationStore(state => state.destinationAddress)

    const drivers = useDriverStore(state => state.drivers)
    const selectedDriver = useDriverStore(state => state.selectedDriver)

    const driver = drivers.filter( driver => selectedDriver === driver.id)[0]

  return (
    <StripeProvider
      publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY!}
      merchantIdentifier="merchant.identifier" // required for Apple Pay
      urlScheme="rydr" // required for 3D Secure and bank redirects
    >
    <RideLayout title='Choose a Rider' snapPoints={['45%','85%']}>
        <Text className='text-xl font-JakartaBold text-left'>Ride Information</Text>
        <View className='flex flex-col items-center justify-center mt-10 w-full'>
            <Image source={{uri:driver.profileImageUrl}} className='size-24 rounded-full' />
            <View className='flex flex-row items-center justify-center mt-2 gap-2'>
                <Text className='text-lg font-JakartaBold'>{driver.firstName}</Text>
                <View className='flex flex-row items-center justify-center'>
                    <Image source={icons.star} className='w-5 h-5' />
                     <Text className='text-lg font-JakartaMedium'>4</Text>
                </View>
            </View>

            <View className='flex flex-col items-center justify-center w-full gap-10 mt-5 bg-general-600 rounded-2xl p-5'>
                <View className='flex flex-row items-center justify-between w-full'>
                    <Text className='text-lg font-JakartaSemiBold '>
                        Ride Price
                    </Text>
                    <Text className='text-lg font-JakartaBold text-green-700'>
                        ${driver.price}
                    </Text>
                </View>

                <View className='flex flex-row items-center justify-between w-full'>
                    <Text className='text-lg font-JakartaSemiBold '>
                        Pickup Time
                    </Text>
                    <Text className='text-lg font-JakartaBold '>
                        {formatTime(parseInt(`${driver.time}`))}
                    </Text>
                </View>

                <View className='flex flex-row items-center justify-between w-full'>
                    <Text className='text-lg font-JakartaSemiBold '>
                        Car Seats
                    </Text>
                    <Text className='text-lg font-JakartaBold '>
                        4
                    </Text>
                </View>
            </View>

            <View className='flex flex-col items-start justify-start'>
            <View className='flex flex-row items-center justify-start mt-10 border-t border-b border-general-700 w-full py-3'>
                <Image source={icons.to} className='w-6 h-6' />
                <Text className='text-md font-JakartaSemiBold ml-2'>{userAddress}</Text>
            </View>

            <View className='flex flex-row items-center justify-start border-t border-b border-general-700 w-full py-3'>
                <Image source={icons.map} className='w-6 h-6' />
                <Text className='text-md font-JakartaSemiBold ml-2'>{destinationAddress}</Text>
            </View>
            </View>

           
        </View>
        <Payment price={driver.price!} rideTime={driver.time!} driverId={driver.id} farePrice={driver.price!} />
    </RideLayout>
    </StripeProvider>
  )
}

export default BookRide