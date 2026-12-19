import { View, Text } from 'react-native'
import { useLocationStore } from '../../../store/location.store'
import RideLayout from '@/components/RideLayout'
import SearchInput from '@/components/SearchInput'
import { icons } from '@/constants'
import CustomButton from '@/components/CustomButton'
import { router } from 'expo-router'


const FindRide = () => {
    const userAddress = useLocationStore(state => state.userAddress)
    const userLatitude = useLocationStore(state => state.userLatitude)
    const userLongitude = useLocationStore(state => state.userLongitude)
    const userCountryCode = useLocationStore(state => state.userCountryCode)
    const userState = useLocationStore(state => state.userState)
    const destinationAddress = useLocationStore(state => state.destinationAddress)
    const setUserLocation = useLocationStore(state => state.setUserLocation)
    const setDestinationAddress = useLocationStore(state => state.setDestinationLocation)

  return (
 
    <RideLayout title=' Find Ride' snapPoints={["85%"]}>
      <View className='my-3'>
        <Text className='text-lg font-JakartaSemiBold mb-3'>From</Text>
        <SearchInput
          icon={icons.target}
          initialLocation={userAddress!}
          containerStyle='bg-neutral-100'
          textInputBackgroundColor='#f5f5f5'
          latitude={userLatitude ?? undefined}
          longitude={userLongitude ?? undefined}
          countryCode={userCountryCode ?? undefined}
          state={userState ?? undefined}
          handlePress={(location) => setUserLocation(location)}
        />
      </View>

      <View className='my-3'>
        <Text className='text-lg font-JakartaSemiBold mb-3'>To</Text>
        <SearchInput
          icon={icons.map}
          initialLocation={destinationAddress!}
          containerStyle='bg-neutral-100'
          textInputBackgroundColor='transparent'
          latitude={userLatitude ?? undefined}
          longitude={userLongitude ?? undefined}
          countryCode={userCountryCode ?? undefined}
          state={userState ?? undefined}
          handlePress={(location) => setDestinationAddress(location)}
        />
      </View>

      <CustomButton title='Find Now' onPress={() => router.push('/(root)/confirm-ride')}
      className='mt-5'
      />
    
    </RideLayout>

  )
}

export default FindRide