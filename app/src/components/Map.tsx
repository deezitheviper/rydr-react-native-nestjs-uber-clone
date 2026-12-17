import MapView, { PROVIDER_DEFAULT } from 'react-native-maps'
import { useLocationStore } from '../../store/location.store'
import { calculateRegion } from '@/libs/map'

const Map = () => {
    const userLatitude = useLocationStore(state => state.userLatitude)
    const userLongitude = useLocationStore(state => state.userLongitude)
    const destinationLatitude = useLocationStore(state => state.destinationLatitude)
    const destinationLongitude = useLocationStore(state => state.userLongitude)

    const region = calculateRegion({
        userLatitude,
        userLongitude,
        destinationLatitude,
        destinationLongitude
})
    

  return (
    <MapView
      provider={PROVIDER_DEFAULT}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: 30,
        backgroundColor: '#ffffff',
      }}
      mapType="standard"
      initialRegion={region}
      showsPointsOfInterests={false}
      userInterfaceStyle='light'
    />
  )
}

export default Map