// import React from 'react';
// import { supabase } from './utils/supabaseClient';
import stripePromise from '@/utils/stripeClient';

const Subscribe = () => {
  const handleSubscribe = async () => {
    const stripe = await stripePromise;

    // Call your backend to create a Checkout Session
    const { data: sessionId } = await fetch('/create-checkout-session', {
      method: 'POST',
    }).then((res) => res.json());

    // Redirect to Stripe Checkout
    const result = await stripe.redirectToCheckout({ sessionId });
    if (result.error) console.error(result.error.message);
  };
  return (
    <div>
      <button onClick={handleSubscribe}>Subscribe</button>
    </div>
  );
};

export default Subscribe;
