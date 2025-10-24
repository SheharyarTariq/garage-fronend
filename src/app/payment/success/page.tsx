import Stripe from 'stripe';
import SuccessPayment from "@/components/garage-owner/success-payment";
import { redirect } from 'next/navigation';
import { config } from '../../../../config';
import { routes } from '@/lib/utils/routes';

type SearchParams = Promise<{ [key: string]: string }>
const stripe = new Stripe(config.stripeSecretKey!, {
  apiVersion: '2025-06-30.basil',
});

export default async function PaymentSuccess(props: {
  searchParams: SearchParams
}) {

  const searchParams = await props.searchParams
  const sessionId =searchParams.session_id;
  if (!sessionId) {
    redirect(routes.ui.cancelPayment);
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status !== 'paid') {
    redirect(routes.ui.cancelPayment);
  }

  return <SuccessPayment />;
}
