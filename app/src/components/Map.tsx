import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps'
import { useDriverStore, useLocationStore } from '../../store/location.store'
import {
    calculateDriverTimes,
    calculateRegion,
    generateMarkersFromData,
    getRouteCoordinates,
} from '@/libs/map'
import type { RouteCoordinate } from '@/libs/map'
import { useEffect, useMemo, useState } from 'react'
import { MarkerData } from '@/types/type'
import { icons } from '@/constants'
import { useQuery } from '@tanstack/react-query'
import api from '@/services/api'
import { ActivityIndicator, View } from 'react-native'




const Map = () => {
    const [route, setRoute] = useState<{
      key: string
      coordinates: RouteCoordinate[]
    } | null>(null)
    const userLatitude = useLocationStore(state => state.userLatitude)
    const userLongitude = useLocationStore(state => state.userLongitude)
    const destinationLatitude = useLocationStore(state => state.destinationLatitude)
    const destinationLongitude = useLocationStore(state => state.destinationLongitude)
    const selectedDriver = useDriverStore(state => state.selectedDriver)
    const setDrivers = useDriverStore(state => state.setDrivers)

    const getDrivers = async () => {
      const res = await api.get('driver')
      return res.data
    }
    const {data:drivers,isPending} = useQuery({queryKey:['drivers'], queryFn:getDrivers})

    const region = calculateRegion({
        userLatitude,
        userLongitude,
        destinationLatitude,
        destinationLongitude
    })
    const routeKey =
      userLatitude && userLongitude && destinationLatitude && destinationLongitude
        ? `${userLatitude},${userLongitude}:${destinationLatitude},${destinationLongitude}`
        : null
    
    // useEffect(()=> {
    //   setDrivers(drivers)
    // },[])

  const markers:MarkerData[]|undefined = useMemo(() => {
    if (!userLatitude || !userLongitude) return []

    if(drivers){
      return generateMarkersFromData({
        data: drivers,
        userLatitude,
        userLongitude,
      })
    }
  }, [userLatitude, userLongitude,drivers])


  useEffect(() => {
    if(markers && markers.length > 0 && destinationLatitude && destinationLongitude){
        calculateDriverTimes({
          markers,
          userLatitude,
          userLongitude,
          destinationLatitude,
          destinationLongitude
        }).then((drivers) => {
          setDrivers(drivers as unknown as MarkerData[])
        })
    }
  },[destinationLatitude, destinationLongitude, markers, setDrivers, userLatitude, userLongitude])

  useEffect(() => {
    if (
      !userLatitude ||
      !userLongitude ||
      !destinationLatitude ||
      !destinationLongitude
    ) {
      return
    }

    let active = true

    getRouteCoordinates(
      userLongitude,
      userLatitude,
      destinationLongitude,
      destinationLatitude,
    )
      .then(coordinates => {
        if (active) setRoute({ key: routeKey!, coordinates })
      })
      .catch(error => {
        if (active) {
          setRoute(null)
          console.error('Unable to load route directions', error)
        }
      })

    return () => {
      active = false
    }
  }, [destinationLatitude, destinationLongitude, routeKey, userLatitude, userLongitude])


  if(isPending || !userLatitude || !userLongitude ){
    return (
      <View className='flex justify-center items-center w-full'>
        <ActivityIndicator size="small" color="#000" />
      </View>
    )
  }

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
      region={region}
      showsPointsOfInterests={false}
      showsUserLocation={true}
      userInterfaceStyle='light'
    >
      {markers?.map((marker:MarkerData) => (
        <Marker
          key={marker.id}
          coordinate={{
            latitude: marker.latitude!,
            longitude: marker.longitude!
          }}
          title={marker.title}
          image={selectedDriver === marker.id? icons.selectedMarker : icons.marker}
        />
      ))}

      {destinationLatitude && destinationLongitude && (
        <>
        <Marker
          key="destination"
          coordinate={{
            latitude:destinationLatitude,
            longitude:destinationLongitude
          }}
          title='Destination'
          image={icons.pin}
        />
        </>
      )}

      {route?.key === routeKey && route.coordinates.length > 1 && (
        <Polyline
          coordinates={route.coordinates}
          strokeColor="#2F80ED"
          strokeWidth={5}
        />
      )}

    </MapView>
  )
}

export default Map