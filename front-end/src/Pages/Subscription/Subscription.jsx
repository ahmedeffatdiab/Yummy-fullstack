import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { loadStripe } from '@stripe/stripe-js';
import SkeletonLoader from '../../components/SkeletonLoader';

const stripePromise = loadStripe('pk_test_51NyDEZJcducF0sHDjm3bCU0FP61nwWy1Qx0cKhGsAYnpnwDk4C09e9O3owdI3vMfurPYtTCy98lfeOqXp8hIgcNg00Yqzx9dKF');

const Subscription = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);

  const getAllOffers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/offer/getAllOffers`);
      if (response && response.data) {
        setOffers(response.data);
      } else {
        setOffers([]);
      }
    } catch (error) {
      console.error('❌ Error fetching offers:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllOffers();
  }, []);

  const handleClick = async (id, price, duration) => {
    const selected = { id, price, duration };
    makePayment(selected);
  };
  const makePayment = async (offer) => {
  try {
    const stripe = await stripePromise;

    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/api/offer/subscribe`,
      {
        data: offer,
        currency: 'USD',
      },
      {
        headers: {
          'Content-Type': 'application/json',
          authorization: `Bearer ${localStorage.getItem('userToken')}`,
        },
      }
    );

    const session = response.data;

    await stripe.redirectToCheckout({
      sessionId: session.id,
    });
  } catch (error) {
    const msg = error?.response?.data?.message || error.message;
    console.error('❌ Stripe checkout failed:', msg);
  }
};

  return (
    <>
      {loading ? (
        <SkeletonLoader type="subscription" />
      ) : (
        <div className="max-w-5xl mx-auto p-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {offers.map(({ _id, duration, price, discount, description }, idx) => (
            <div
              key={_id || idx}
              className={`flex flex-col border rounded-lg p-6 shadow-md transition-shadow duration-300 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 ${
                duration === 'Free' ? 'border-green-500' : 'border-gray-300 dark:border-gray-700'
              }`}
            >
              <p className="mx-auto text-yellow-600 text-2xl font-bold mt-2 mb-3">Subscription</p>
              <h2 className="text-2xl font-bold mb-2">{duration}</h2>

              <p
                className={`text-4xl font-extrabold mb-4 ${
                  duration === 'Free' ? 'text-green-600 dark:text-green-400' : ''
                }`}
              >
                ${price}
              </p>

              <p className="mb-2 text-sm font-semibold text-red-600 dark:text-red-400">{discount}</p>
              <p className="mb-4 text-gray-700 dark:text-gray-300">{description}</p>

              <button
                onClick={() => handleClick(_id, price, duration)}
                className={`mt-auto font-semibold py-2 px-6 rounded transition ${
                  duration === 'Free'
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-red-600 hover:bg-red-700 text-white'
                }`}
              >
                {duration === 'Free' ? 'Get Started' : 'Subscribe'}
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Subscription;
