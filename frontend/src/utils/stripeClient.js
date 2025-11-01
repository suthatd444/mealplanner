import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_51HwOMvJWmpEi3AapNEHRFFXSftHVSrztAVhvJZ4rPaJD5kHcZEvJY2gqLnSg6wGmxI4FCotUNSjrCqz3C3wpwwqK009iHNgzeS');

export default stripePromise;
