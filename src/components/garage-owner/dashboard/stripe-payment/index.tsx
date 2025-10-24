import apiCall from '@/lib/utils/api-call';
import toast from 'react-hot-toast';
import Button from '@/components/common/user/button';
import { loadStripe } from '@stripe/stripe-js';
import { config } from '../../../../../config';
import { routes } from '@/lib/utils/routes';

const stripePromise = loadStripe(config.stripeKey as string);

const PaymentButton = () => {
  const handleClick = async () => {
    try {
      const response = await apiCall({
      path: routes.api.stripe.session,
      method: "POST",
      isProtected: true,
    })
    if (response.status == 200) {
      const stripe = await stripePromise;
      stripe?.redirectToCheckout({ sessionId: response.data.sessionId });
    }
  } catch (error: unknown) {
      toast.error("An unexpected error occurred.");
      console.log("Unexpected error:", error);
  }
  };

  return <Button className="text-white px-4" onClick={handleClick}>Pay to Add More Garages</Button>;
};

export default PaymentButton;
