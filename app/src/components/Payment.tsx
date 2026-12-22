import { Modal, Text, View } from 'react-native'
import CustomButton from './CustomButton'
import { useStripe } from '@stripe/stripe-react-native';
import { useState } from 'react';
import api from '@/services/api';
import { useLocationStore } from '../../store/location.store';
import { router } from 'expo-router';


const Payment = ({price,rideTime,driverId,farePrice}:
  {price:number, rideTime:number; driverId:string; farePrice:number}) => {
    const { initPaymentSheet, presentPaymentSheet } = useStripe();
    const [loading, setLoading] = useState(false);
    const originAddress = useLocationStore(state => state.userAddress);
    const destinationAddress = useLocationStore(state => state.destinationAddress);
    const originLatitude = useLocationStore(state => state.userLatitude);
    const originLongitude = useLocationStore(state => state.userLongitude);
    const destinationLatitude = useLocationStore(state => state.destinationLatitude);
    const destinationLongitude = useLocationStore(state => state.destinationLongitude);

    const [success, setSuccess] = useState(true)

    const fetchPaymentSheetParams = async () => {
        const response = await api.post('/payment/initialize',{price})
        const { paymentIntent, customerSessionClientSecret, customer } = response.data;

        return {
        paymentIntent,
        customerSessionClientSecret,
        customer,
        };
  };
const openPaymentSheet = async () => {
  setLoading(true);

  try {
    const {
      paymentIntent,
      customerSessionClientSecret,
      customer,
    } = await fetchPaymentSheetParams();

    const { error: initError } = await initPaymentSheet({
      merchantDisplayName: 'Rydr, Inc.',
      paymentIntentClientSecret: paymentIntent,
      customerSessionClientSecret,
      customerId: customer,
      allowsDelayedPaymentMethods: true,
    });

    if (initError) {
      console.error(initError);
      return;
    }

    const { error: presentError } = await presentPaymentSheet();

    if (presentError) {
      console.error(presentError);
      return;
    }

    const res = await api.post('payment/pay-ride',{
      originAddress,
      destinationAddress,
      originLatitude,
      originLongitude,
      destinationLatitude,
      destinationLongitude,
      rideTime,
      farePrice,
      paymentStatus:"paid",
      driverId
    })
    setSuccess(true)
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}




  return (
    <View>
      <CustomButton 
        title='Confirm Ride'
        disabled={loading}
        onPress={openPaymentSheet}
        className='mt-10'
        />
        <Modal
        visible={success}
        animationType='fade'
        >
          <View className='flex flex-col items-center justify-center bg-white p-7 rounded-2xl'>
            <Text className='text-2xl text-center font-JakartaBold mt-5'>
              Ride Booked!
            </Text>
            <Text className='text-md text-general-200 font-JakartaMedium text-center mt-3'>
              Thank you for your booking. Your reservation has been placed.
              Proceed with your trip!
            </Text>

            <CustomButton
              title='Back Home'
              onPress={() => router.push('/(tabs)/home')}
              className='mt-5'
            />
          </View>
        </Modal>
    </View>
  )
}

export default Payment