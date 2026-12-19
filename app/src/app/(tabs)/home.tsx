import { View, Text, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import RideCard from '@/components/RideCard'
import { icons, images } from '@/constants'
import useAuthStore from '../../../store/auth.store'
import SearchInput from '@/components/SearchInput'
import Map from '@/components/Map'
import { Ride } from '@/types/type'
import { useLocationStore } from '../../../store/location.store'
import { useEffect, useState } from 'react'
import * as Location from 'expo-location'
import { router } from 'expo-router'

const rides: (Ride & { ride_id: string })[] = [
  {
    ride_id: 'ride-sf-golden-gate-001',
    origin_address: 'Ferry Building, San Francisco',
    destination_address: 'Golden Gate Bridge, San Francisco',
    origin_latitude: 37.7955,
    origin_longitude: -122.3937,
    destination_latitude: 37.8199,
    destination_longitude: -122.4783,
    ride_time: 35,
    fare_price: 28,
    payment_status: 'paid',
    driver_id: 101,
    user_email: 'rider@example.com',
    created_at: '2024-08-12T05:19:20.620Z',
    driver: {
      first_name: 'Aarav',
      last_name: 'Sharma',
      car_seats: 4,
    },
  },
  {
    ride_id: 'ride-tokyo-sensoji-002',
    origin_address: 'Shibuya Crossing, Tokyo',
    destination_address: 'Sensō-ji Temple, Tokyo',
    origin_latitude: 35.6595,
    origin_longitude: 139.7005,
    destination_latitude: 35.7148,
    destination_longitude: 139.7967,
    ride_time: 32,
    fare_price: 2800,
    payment_status: 'paid',
    driver_id: 102,
    user_email: 'rider@example.com',
    created_at: '2024-08-15T08:42:00.000Z',
    driver: {
      first_name: 'Sita',
      last_name: 'Gurung',
      car_seats: 6,
    },
  },
  {
    ride_id: 'ride-cape-table-mountain-003',
    origin_address: 'V&A Waterfront, Cape Town',
    destination_address: 'Table Mountain Aerial Cableway, Cape Town',
    origin_latitude: -33.9036,
    origin_longitude: 18.4204,
    destination_latitude: -33.9501,
    destination_longitude: 18.403,
    ride_time: 22,
    fare_price: 180,
    payment_status: 'pending',
    driver_id: 103,
    user_email: 'rider@example.com',
    created_at: '2024-08-18T11:05:00.000Z',
    driver: {
      first_name: 'Nima',
      last_name: 'Tamang',
      car_seats: 3,
    },
  },
  {
    ride_id: 'ride-rio-corcovado-004',
    origin_address: 'Copacabana Beach, Rio de Janeiro',
    destination_address: 'Christ the Redeemer, Rio de Janeiro',
    origin_latitude: -22.9711,
    origin_longitude: -43.1822,
    destination_latitude: -22.9519,
    destination_longitude: -43.2105,
    ride_time: 35,
    fare_price: 42,
    payment_status: 'paid',
    driver_id: 104,
    user_email: 'rider@example.com',
    created_at: '2024-08-20T14:30:00.000Z',
    driver: {
      first_name: 'Mina',
      last_name: 'Rai',
      car_seats: 4,
    },
  },
]
const Home = () => {
  const loading = false
  const user = useAuthStore(state => state.user)
  const logout = useAuthStore(state => state.logout)
  const setUserLocation = useLocationStore(state => state.setUserLocation)
  const setDestinationLocation = useLocationStore(state => state.setDestinationLocation)
  const userLatitude = useLocationStore(state => state.userLatitude)
  const userLongitude = useLocationStore(state => state.userLongitude)
  const userCountryCode = useLocationStore(state => state.userCountryCode)
  const userState = useLocationStore(state => state.userState)

  const [hasPermissions, setHasPermissions] = useState(false)

  const handleDestinationPress = (location:{latitude:number;longitude:number; address:string}) => {
    setDestinationLocation(location)
    router.push('/(root)/find-ride')
  }

  useEffect(() => {
    const requestLocation = async () => {
      let {status} = await Location.requestForegroundPermissionsAsync();
      if(status !== 'granted'){
        setHasPermissions(false)
      }
      let location = await Location.getCurrentPositionAsync()
      const address = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      })
      const currentAddress = address[0]

      if (!currentAddress?.country || !currentAddress.isoCountryCode || !currentAddress.region) {
        throw new Error('Could not determine your country and state')
      }

      
      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        address:
          currentAddress.formattedAddress ??
          `${currentAddress.name}, ${currentAddress.region}`,
        country: currentAddress.country,
        countryCode: currentAddress.isoCountryCode,
        state: currentAddress.region,
      })
    }

    void requestLocation()

  }, [setUserLocation])

  return (
    <SafeAreaView className='flex-1 bg-general-500'>
      <FlatList
        data={rides}
        keyExtractor={(item) => item.ride_id}
        renderItem={({item}) => <RideCard ride={item}/> }
        className='px-5'
        keyboardShouldPersistTaps='handled'
        contentContainerStyle={{
          flexGrow:1,
          paddingBottom:100,
          gap:10
        }}
        ListEmptyComponent={() => (
          <View className='flex-1 items-center justify-center'>
            {!loading? 
            <>
            <Image source={images.noResult} className='w-40 h-40' 
            alt='No recent rides found'
            resizeMethod="auto"
            />
            <Text className='text-sm'>No recent rides found</Text>
            </>
            :
             <ActivityIndicator size="small" color="#000000" /> 
          }
          </View>
        )}
        ListHeaderComponent={() => (
          <>
          <View className='flex flex-row items-center justify-between my-5' >
            <Text className='text-md capitalize font-JakartaBold'>
              Welcome, {""} 
              {user?.name || user?.email.split('@')[0]} 👋
            </Text>
            <TouchableOpacity onPress={logout}>
              <Image
                source={icons.out}
                style={{ width: 22, height: 22 }}
                resizeMode="contain"
              /> 
            </TouchableOpacity>
          </View>

          <SearchInput 
            handlePress={handleDestinationPress}
            containerStyle='bg-white shadow-md shadow-neutral-300' 
            latitude={userLatitude ?? undefined}
            longitude={userLongitude ?? undefined}
            countryCode={userCountryCode ?? undefined}
            state={userState ?? undefined}
          />

          <Text className='text-xl font-JakartaBold mt-5 mb-3'>
            Your Current Location
          </Text>
          <View className='flex flex-row items-center bg-transparent h-[300px]'>
            <Map />
          </View>

          <Text className='text-xl font-JakartaBold mt-5 mb-3'>
            Recent Rides
          </Text>
          </>
        )}
      />
    </SafeAreaView>
  )
}

export default Home