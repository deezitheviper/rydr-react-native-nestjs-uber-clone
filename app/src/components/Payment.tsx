import { View } from 'react-native'
import CustomButton from './CustomButton'
import { useStripe } from '@stripe/stripe-react-native';
import { useState } from 'react';
import api from '@/services/api';


const Payment = ({price}:{price:number}) => {
    const { initPaymentSheet, presentPaymentSheet } = useStripe();
    const [loading, setLoading] = useState(false);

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

    console.log('Payment successful');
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
    </View>
  )
}

export default Payment