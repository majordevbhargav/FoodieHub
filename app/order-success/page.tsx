'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, MapPin } from 'lucide-react';

const OrderSuccessPage = () => {
  const orderNumber = Math.random().toString(36).substr(2, 9).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-8">
      <div className="max-w-md w-full mx-4">
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Thank you for your order. Your delicious food is being prepared and will be delivered soon.
            </p>

            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">Order Number</p>
              <p className="text-lg font-semibold text-orange-600 dark:text-orange-400">
                #{orderNumber}
              </p>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-300">
                <Clock className="h-4 w-4" />
                <span>Estimated delivery: 25-35 minutes</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>Delivering to your address</span>
              </div>
            </div>

            <div className="space-y-3">
              <Link
                href="/profile"
                className="block w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Track Your Order
              </Link>
              <Link
                href="/restaurants"
                className="block w-full border border-orange-600 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Order Again
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Order Status Timeline */}
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mt-6"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Order Status
          </h2>
          
          <div className="space-y-4">
            {[
              { status: 'Order Confirmed', time: 'Just now', completed: true },
              { status: 'Preparing Food', time: '5-10 min', completed: false },
              { status: 'Out for Delivery', time: '15-20 min', completed: false },
              { status: 'Delivered', time: '25-35 min', completed: false },
            ].map((step, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full ${step.completed ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`} />
                <div className="flex-1">
                  <p className={`font-medium ${step.completed ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-300'}`}>
                    {step.status}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{step.time}</p>
                </div>
                {step.completed && (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;