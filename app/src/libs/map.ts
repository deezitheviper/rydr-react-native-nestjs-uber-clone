import {Driver, MarkerData} from "@/types/type";

const OSRM_ROUTING_URL = 'https://router.project-osrm.org/route/v1/driving';

interface OsrmRouteResponse {
    code: string;
    routes?: Array<{
        duration?: number;
    }>;
}

const getRouteDurationSeconds = async (
    startLongitude: number,
    startLatitude: number,
    endLongitude: number,
    endLatitude: number,
) => {
    const coordinates = `${startLongitude},${startLatitude};${endLongitude},${endLatitude}`;
    const response = await fetch(
        `${OSRM_ROUTING_URL}/${coordinates}?overview=false&steps=false`,
    );

    if (!response.ok) {
        throw new Error(`OSRM routing failed with status ${response.status}`);
    }

    const data = await response.json() as OsrmRouteResponse;
    const duration = data.routes?.[0]?.duration;

    if (data.code !== 'Ok' || typeof duration !== 'number') {
        throw new Error('OSRM routing returned an invalid route');
    }

    return duration;
};


export const generateMarkersFromData = ({
                                            data,
                                            userLatitude,
                                            userLongitude,
                                        }: {
    data: Driver[];
    userLatitude: number;
    userLongitude: number;
}): MarkerData[] => {
    return data.map((driver) => {
        const latOffset = (Math.random() - 0.5) * 0.01; // Random offset between -0.005 and 0.005
        const lngOffset = (Math.random() - 0.5) * 0.01; // Random offset between -0.005 and 0.005

        return {
            ...driver,
            latitude: userLatitude + latOffset,
            longitude: userLongitude + lngOffset,
            title: `${driver.firstName} ${driver.lastName}`,
        };
    });
};

export const calculateRegion = ({
                                    userLatitude,
                                    userLongitude,
                                    destinationLatitude,
                                    destinationLongitude,
                                }: {
    userLatitude: number | null;
    userLongitude: number | null;
    destinationLatitude?: number | null;
    destinationLongitude?: number | null;
}) => {
    if (!userLatitude || !userLongitude) {
        return {
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        };
    }

    if (!destinationLatitude || !destinationLongitude) {
        return {
            latitude: userLatitude,
            longitude: userLongitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        };
    }

    const minLat = Math.min(userLatitude, destinationLatitude);
    const maxLat = Math.max(userLatitude, destinationLatitude);
    const minLng = Math.min(userLongitude, destinationLongitude);
    const maxLng = Math.max(userLongitude, destinationLongitude);

    const latitudeDelta = (maxLat - minLat) * 1.3; // Adding some padding
    const longitudeDelta = (maxLng - minLng) * 1.3; // Adding some padding

    const latitude = (userLatitude + destinationLatitude) / 2;
    const longitude = (userLongitude + destinationLongitude) / 2;

    return {
        latitude,
        longitude,
        latitudeDelta,
        longitudeDelta,
    };
};

export const calculateDriverTimes = async ({
                                               markers,
                                               userLatitude,
                                               userLongitude,
                                               destinationLatitude,
                                               destinationLongitude,
                                           }: {
    markers: MarkerData[];
    userLatitude: number | null;
    userLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
}) => {
    if (
        !userLatitude ||
        !userLongitude ||
        !destinationLatitude ||
        !destinationLongitude
    )
        return;

        //         const timesPromises = markers.map(async (marker) => {
        //     const responseToUser = await fetch(
        //         `https://maps.googleapis.com/maps/api/directions/json?origin=${marker.latitude},${marker.longitude}&destination=${userLatitude},${userLongitude}&key=${directionsAPI}`,
        //     );
        //     const dataToUser = await responseToUser.json();
        //     const timeToUser = dataToUser.routes[0].legs[0].duration.value; // Time in seconds

        //     const responseToDestination = await fetch(
        //         `https://maps.googleapis.com/maps/api/directions/json?origin=${userLatitude},${userLongitude}&destination=${destinationLatitude},${destinationLongitude}&key=${directionsAPI}`,
        //     );
        //     const dataToDestination = await responseToDestination.json();
        //     const timeToDestination =
        //         dataToDestination.routes[0].legs[0].duration.value; // Time in seconds

        //     const totalTime = (timeToUser + timeToDestination) / 60; // Total time in minutes
        //     const price = (totalTime * 0.5).toFixed(2); // Calculate price based on time

        //     return {...marker, time: totalTime, price};
        // });

    const timesPromises = markers.map(async (marker) => {
        const timeToUser = await getRouteDurationSeconds(
            marker.longitude!,
            marker.latitude!,
            userLongitude,
            userLatitude,
        );

        const timeToDestination = await getRouteDurationSeconds(
            userLongitude,
            userLatitude,
            destinationLongitude,
            destinationLatitude,
        );

        const totalTime = (timeToUser + timeToDestination) / 60;
        const price = Number((totalTime * 0.5).toFixed(2));

        return {...marker, time: totalTime, price};
    });

    return await Promise.all(timesPromises);
};