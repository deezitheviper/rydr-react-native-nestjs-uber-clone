import { icons } from '@/constants';
import { Tabs } from 'expo-router'
import { Image, ImageSourcePropType, View } from 'react-native';

const TabIcon = ({focused,source}:{focused:boolean; source:ImageSourcePropType}) => (
    <View className={`size-12 flex flex-row items-center justify-center rounded-full
        ${focused ? 'bg-green-400': ""}`}>
        <Image source={source} tintColor="white" resizeMode='contain' className='size-7'/>
    </View>
);

const _layout = () => {
  return (
   <Tabs
   screenOptions={{
    headerShown:false,
    tabBarShowLabel:false,
    tabBarActiveTintColor:"white",
    tabBarIconStyle: {
        width: 48,
        height: 48,
        marginTop: 10,
        },
    tabBarStyle:{
        backgroundColor: "#333333",
        borderRadius:50,
        paddingBottom:0,
        overflow: "hidden",
        marginHorizontal:20,
        height:78,
        position:"absolute",
        bottom:40,
    }
   }}
   >

    <Tabs.Screen 
        name="home"
        options={{
            title:"Home",
            headerShown:false,
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={icons.home}/>
        }}
    />

    <Tabs.Screen 
        name="history"
        options={{
            title:"Rides",
            headerShown:false,
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={icons.list}/>
        }}
    />

    <Tabs.Screen 
        name="chat"
        options={{
            title:"Chat",
            headerShown:false,
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={icons.chat}/>
        }}
    />

    <Tabs.Screen 
        name="profile"
        options={{
            title:"Profile",
            headerShown:false,
            tabBarIcon: ({focused}) => <TabIcon focused={focused} source={icons.person}/>
        }}
    />
   </Tabs>
  )
}

export default _layout