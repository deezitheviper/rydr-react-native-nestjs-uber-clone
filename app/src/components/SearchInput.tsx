
import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native'

import { icons } from '@/constants'
import { searchLocations } from '@/services/location.service'
import { LocationSuggestion, LocationCoordinates } from '@/types/type'

interface SearchInputProps {
  icon?: any
  containerStyle?: string
  initialLocation?: string
  textInputBackgroundColor?: string
  handlePress: (location: LocationCoordinates) => void
  latitude?: number
  longitude?: number
  countryCode?: string
  state?: string
}

const SearchInput = ({
  icon,
  containerStyle,
  initialLocation,
  textInputBackgroundColor,
  handlePress,
  latitude,
  longitude,
  countryCode,
  state,
}: SearchInputProps) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<LocationSuggestion[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null)
  const shouldSearch = query.trim().length >= 3
  const canSearch = shouldSearch && query.trim() !== selectedAddress

  useEffect(() => {
    if (!canSearch) return

    let active = true

    const timer = setTimeout(async () => {
      try {
        setLoading(true)
        setError(false)
        setResults([])

        const locations = await searchLocations(
          query.trim(),
          latitude,
          longitude,
          countryCode,
          state,
        )

        if (active) setResults(locations)
          
      } catch (err) {
    
        if (active) {
          setResults([])
          setError(true)
        }
      } finally {
        if (active) setLoading(false)
      }
    }, 350)

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [query, latitude, longitude, countryCode, state, canSearch])

  const selectLocation = (location: LocationSuggestion) => {
    setSelectedAddress(location.address)
    setQuery(location.address)
    setResults([])

    handlePress({
      latitude: location.latitude,
      longitude: location.longitude,
      address: location.address,
    })
  }

  return (
    <View className={`relative z-50 mb-5 ${containerStyle ?? ''}`}>

      <View
        className="flex-row items-center rounded-full px-4"
        style={{
          backgroundColor: textInputBackgroundColor || 'white',
          minHeight: 58,
        }}
      >
        <Image
          source={icon || icons.search}
          className="h-6 w-6"
          resizeMode="contain"
        />

        <TextInput
          value={query}
          onChangeText={text => {
            setSelectedAddress(null)
            setQuery(text)
          }}
          placeholder={initialLocation || 'Search destination'}
          placeholderTextColor="gray"
          className="ml-3 flex-1 text-base font-semibold"
          returnKeyType="search"
          autoCorrect={false}
        />

        {canSearch && loading && (
          <ActivityIndicator size="small" />
        )}
      </View>

      {canSearch && results.length > 0 && (
        <View
          className="mt-2 overflow-hidden rounded-xl bg-white"
          style={{
            elevation: 8,
            shadowColor: '#000',
            shadowOpacity: 0.12,
            shadowRadius: 10,
          }}
        >
          <FlatList
            keyboardShouldPersistTaps="handled"
            data={results}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => selectLocation(item)}
                className="flex-row items-center border-b border-gray-100 px-4 py-4"
              >
                <Image
                  source={icons.search}
                  className="mr-3 h-5 w-5"
                  resizeMode="contain"
                />

                <View className="flex-1">
                  <Text className="font-semibold text-gray-900">
                    {item.name}
                  </Text>

                  <Text
                    numberOfLines={2}
                    className="mt-1 text-sm text-gray-500"
                  >
                    {item.address}
                  </Text>
                </View>
              </Pressable>
            )}
          />
        </View>
      )}

      {error && canSearch && !loading && (
        <Text className="mt-2 px-4 text-sm text-red-500">
          Unable to search locations. Please try again.
        </Text>
      )}

      {!loading && !error && canSearch && results.length === 0 && (
        <Text className="mt-2 px-4 text-sm text-gray-500">
          No locations found.
        </Text>
      )}

    </View>
  )
}

export default SearchInput
