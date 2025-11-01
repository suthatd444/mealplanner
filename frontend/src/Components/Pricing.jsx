
// import stripePromise from '@/utils/stripeClient';
import { supabase } from '@/utils/supabaseClient';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';

const Pricing = () => {
    const [user, setUser] = useState();
    // Function to handle logout

    useEffect(() => {
        const getUser = async () => {
            const { data } = await supabase.auth.getUser();
            setUser(data.user);
        };

        getUser();
        supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });
    }, []);

    
   
    const handleSubscription = async () => {
        const stripePromise = await loadStripe('pk_test_51HwOMvJWmpEi3AapNEHRFFXSftHVSrztAVhvJZ4rPaJD5kHcZEvJY2gqLnSg6wGmxI4FCotUNSjrCqz3C3wpwwqK009iHNgzeS');

        const response = await fetch(
          "http://localhost:3001/create-stripe-session-subscription",
          {
            method: "POST",
            headers: { "Content-Type": "Application/JSON" },
            body: JSON.stringify([
              { item: "Online Video Editor", qty: "3", itemCode: "99" ,email:user},
            ]),
          }
        );
    
        if (response.status === 409) {
          const data = await response.json();
          if (data && data.redirectUrl) {
            window.location.href = data.redirectUrl; // redirect to billing portal if user is already subscribed
          }
        } else {
          const session = await response.json();
          stripePromise.redirectToCheckout({
            sessionId: session.id,
          });
        }
      };

    return (<section className="   py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
                    Pricing Plans
                </h2>
                <p className="mt-4 text-xl text-gray-400">
                    Simple, transparent pricing for your business needs.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
                {/* Free Plan  */}
                <div className="bg-gray-800 rounded-lg shadow-lg p-6 transform hover:scale-105 transition duration-300">
                    <div className="mb-8">
                        <h3 className="text-2xl font-semibold text-white">Free</h3>
                        <p className="mt-4 text-gray-400">Get started with our basic features.</p>
                    </div>
                    <div className="mb-8">
                        <span className="text-5xl font-extrabold text-white">$0</span>
                        <span className="text-xl font-medium text-gray-400">/day</span>
                    </div>
                    <ul className="mb-8 space-y-4 text-gray-400">
                        <li className="flex items-center">
                            <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>1 day meal plan</span>
                        </li>
                        {/* <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>10 transactions per month</span>
                </li> */}
                        <li className="flex items-center">
                            <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Basic support</span>
                        </li>
                    </ul>
                    <a href="#" className="block w-full py-3 px-6 text-center rounded-md text-white font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                        Sign Up
                    </a>
                </div>

                {/* Starter Plan  */}
                <div className="bg-gray-800 rounded-lg shadow-lg p-6 transform hover:scale-105 transition duration-300">
                    <div className="mb-8">
                        <h3 className="text-2xl font-semibold text-white">Starter</h3>
                        <p className="mt-4 text-gray-400">Perfect for all individuals and Gym freaks</p>
                    </div>
                    <div className="mb-8">
                        <span className="text-5xl font-extrabold text-white">$10</span>
                        <span className="text-xl font-medium text-gray-400">/per weekly meal plan</span>
                    </div>
                    <ul className="mb-8 space-y-4 text-gray-400">
                        <li className="flex items-center">
                            <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>1 week meal plan</span>
                        </li>
                        <li className="flex items-center">
                            <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Custom meal plan creation (e.g., 3 meals/day for 7 days)</span>
                        </li>
                        <li className="flex items-center">
                            <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Standard support</span>
                        </li>
                    </ul>
                    <button onClick={handleSubscription} className="block w-full py-3 px-6 text-center rounded-md text-white font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                        Get Started
                    </button>
                </div>

                {/* Pro Plan  */}
                {/* <div className="bg-gray-800 rounded-lg shadow-lg p-6 transform hover:scale-105 transition duration-300">
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white">Pro</h3>
                <p className="mt-4 text-gray-400">Ideal for growing businesses and enterprises.</p>
              </div>
              <div className="mb-8">
                <span className="text-5xl font-extrabold text-white">$99</span>
                <span className="text-xl font-medium text-gray-400">/mo</span>
              </div>
              <ul className="mb-8 space-y-4 text-gray-400">
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Unlimited user accounts</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Unlimited transactions</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Priority support</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Advanced analytics</span>
                </li>
              </ul>
              <a href="#" className="block w-full py-3 px-6 text-center rounded-md text-white font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                Get Started
              </a>
            </div> */}

                {/* Enterprise Plan  */}
                {/* <div className="bg-gray-800 rounded-lg shadow-lg p-6 transform hover:scale-105 transition duration-300">
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-white">Enterprise</h3>
                <p className="mt-4 text-gray-400">Tailored for large-scale deployments and custom needs.</p>
              </div>
              <div className="mb-8">
                <span className="text-5xl font-extrabold text-white">Custom</span>
              </div>
              <ul className="mb-8 space-y-4 text-gray-400">
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Dedicated infrastructure</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Custom integrations</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Dedicated support team</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Premium SLAs</span>
                </li>
              </ul>
              <a href="#" className="block w-full py-3 px-6 text-center rounded-md text-white font-medium bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                Contact Sales
              </a>
            </div> */}
            </div>
        </div>
    </section>);
}

export default Pricing;