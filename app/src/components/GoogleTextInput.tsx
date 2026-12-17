import { View, Text, ImageSourcePropType, Image } from 'react-native'


const GoogleTextInput = ({icon,containerStyle}:
    {icon:ImageSourcePropType,containerStyle:string}) => {
  return (
    <View className={`
    flex flex-row items-center justify-center relative z-50 rounded-full
    ${containerStyle} mb-5
    `}>
        <Image source={icon} className='size-6' />
      <Text>Search</Text>
    </View>
  )
}

export default GoogleTextInput