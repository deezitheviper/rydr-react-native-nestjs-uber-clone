import MapView, { PROVIDER_DEFAULT } from 'react-native-maps'

const Map = () => {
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
      initialRegion={{
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      }}
      showsPointsOfInterests={false}
      userInterfaceStyle='light'
    />
  )
}

export default Map