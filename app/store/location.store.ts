import {
    DriverStore,
    LocationStore,
    MarkerData,
    UserLocationCoordinates,
} from "@/types/type";
import { create } from "zustand";

export const useLocationStore = create<LocationStore>((set) => ({
    userAddress:null,
    userLongitude:null,
    userLatitude:null,
    userCountry:null,
    userCountryCode:null,
    userState:null,
    destinationAddress:null,
    destinationLatitude:null,
    destinationLongitude:null,

    setUserLocation: ({
        latitude,
        longitude,
        address,
        country,
        countryCode,
        state,
    }: UserLocationCoordinates) => set(current => ({
        userAddress: address,
        userLatitude: latitude,
        userLongitude: longitude,
        userCountry: country ?? current.userCountry,
        userCountryCode: countryCode ?? current.userCountryCode,
        userState: state ?? current.userState,
    }))
    ,
    setDestinationLocation: ({latitude,longitude,address}:{
        latitude:number,longitude:number,address:string
    }) => set({destinationAddress:address,destinationLatitude:latitude,destinationLongitude:longitude})
}))

export const useDriverStore = create<DriverStore>((set) => ({
    drivers: [] as MarkerData[],
    selectedDriver: null,
    setSelectedDriver: (id:number) => set({selectedDriver:id}),
    setDrivers: (drivers:MarkerData[]) => set({drivers}),
    clearSelectedDriver: () => set({selectedDriver:null})
}))