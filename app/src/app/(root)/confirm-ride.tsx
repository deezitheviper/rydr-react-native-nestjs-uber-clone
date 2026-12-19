import CustomButton from '@/components/CustomButton'
import DriverCard from '@/components/DriverCard'
import RideLayout from '@/components/RideLayout'
import { router } from 'expo-router'
import { FlatList, View } from 'react-native'
import { useDriverStore } from '../../../store/location.store'

const ConfirmRide = () => {
    const drivers = useDriverStore(state => state.drivers)
    const setDriver = useDriverStore(state => state.setSelectedDriver)
    const selectedDriver = useDriverStore(state => state.selectedDriver)


  return (
    <RideLayout title='Choose a Ride' snapPoints={['65%', '85%']}>
        <FlatList 
            data={drivers}
            renderItem={({item}) => 
            <DriverCard item={item}
             selected={selectedDriver!} 
             setSelected={() => setDriver(Number(item.id!))} 
             />}
            ListFooterComponent={() => (
                <View className="mx-5 mt-10">
                    <CustomButton title='Select Ride' 
                    onPress={() => router.push('/(root)/book-ride')}
                    />
                </View>
            )}
        />
    </RideLayout>
  )
}

export default ConfirmRide