import { DriverStore, LocationStore, MarkerData } from "@/types/type";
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

    setUserLocation: ({latitude,longitude,address,country,countryCode,state}:{
        latitude:number,longitude:number,address:string,country:string,countryCode:string,state:string
    }) => set({
        userAddress:address,
        userLatitude:latitude,
        userLongitude:longitude,
        userCountry:country,
        userCountryCode:countryCode,
        userState:state,
    })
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