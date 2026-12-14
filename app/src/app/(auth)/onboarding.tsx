import CustomButton from "@/components/CustomButton";
import { onboarding } from "@/constants";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {  Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from 'react-native-swiper'

const Onboarding = () => {
  const swiperRef  = useRef<Swiper>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  
  const lastSlide = activeIndex === onboarding.length - 1

  
  return (
    <SafeAreaView className="flex h-full items-center justify-between bg-white pb-10 ">
    <TouchableOpacity onPress={() => router.replace('/(auth)/signup')}
      className="w-full flex justify-end items-end p-5">
        <Text className="text-black text-md font-JakartaBold">Skip</Text>
      </TouchableOpacity>

      <Swiper
          ref={swiperRef}
          loop={false}
          dot={<View className="w-[32px] h-[4px] mx-1 bg-[#E2E8F0] rounded-full" />}
          activeDot={<View className="w-[32px] h-[4px] mx-1 bg-[#0286FF] rounded-full" />}
          onIndexChanged={index => setActiveIndex(index)}
          
      >
        {onboarding.map(item => (
          <View key={item.id} className="flex items-center justify-center p-5">
            <Image source={item.image} className="w-full h-[300px]" resizeMode="contain" />
            <View className="flex flex-row items-center justify-center">
              <Text className="text-black text-center font-JakartaBold text-3xl mx-10">
                {item.title}
              </Text>
            </View>
            <Text className="text-lg font-JakartaSemiBold text-center text-[#858585] mx-10 mt-3">
              {item.description}
            </Text>

          </View>
        ))}
      </Swiper>
      <View className="w-full px-5">
      <CustomButton title={lastSlide? "Get Started": "Next"}
      onPress={() => lastSlide? router.replace('/(auth)/signup'): swiperRef.current?.scrollBy(1)}
      className="w-11/12 mt-10 " />
      </View>
    </SafeAreaView>
  );
};

export default Onboarding;
