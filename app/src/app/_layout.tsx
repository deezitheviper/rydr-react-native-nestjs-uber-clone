import { SplashScreen, Stack } from "expo-router";
import { useFonts } from "expo-font";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import "../../global.css";
import useAuthStore from "../../store/auth.store";


export default function RootLayout() {
  const fetchUser = useAuthStore(state => state.fetchUser)
  const loading = useAuthStore(state => state.loading)

  const [fontsLoaded] = useFonts({
    "Jakarta-Bold": require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
    "Jakarta-ExtraBold": require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
    "Jakarta-ExtraLight": require("../assets/fonts/PlusJakartaSans-ExtraLight.ttf"),
    "Jakarta-Light": require("../assets/fonts/PlusJakartaSans-Light.ttf"),
    "Jakarta-Medium": require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    "Jakarta-Regular": require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    "Jakarta-SemiBold": require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

    useEffect(() => {
     fetchUser()
  },[fetchUser])

  if (!fontsLoaded || loading) return null;

  const queryClient =  new QueryClient();



  return (
    <QueryClientProvider client={queryClient}> 
      <Stack screenOptions={{ headerShown: false }} />
  </QueryClientProvider>
  );
}
