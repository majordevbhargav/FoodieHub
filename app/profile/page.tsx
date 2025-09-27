'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Clock, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ui/ProtectedRoute';

const ProfilePage = () => {
  const { currentUser, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  // Dummy order data
  const orders = [
    {
      id: '#ORD-001',
      date: '2024-01-15',
      restaurant: 'Pizza Palace',
      items: ['Margherita Pizza', 'Caesar Salad'],
      total: 21.98,
      status: 'Delivered'
    },
    {
      id: '#ORD-002',
      date: '2024-01-12',
      restaurant: 'Burger Barn',
      items: ['Classic Cheeseburger', 'French Fries'],
      total: 16.98,
      status: 'Delivered'
    },
    {
      id: '#ORD-003',
      date: '2024-01-10',
      restaurant: 'Sushi Zen',
      items: ['Salmon Roll', 'California Roll', 'Miso Soup'],
      total: 20.97,
      status: 'Delivered'
    }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
              My Profile
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Information */}
              <div className="lg:col-span-1">
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="h-10 w-10 text-orange-600" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {currentUser?.displayName || 'User'}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300">Food Lover</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {currentUser?.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">
                        +1 (555) 123-4567
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">
                        123 Main Street, City
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mt-6"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Quick Stats
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Total Orders</span>
                      <span className="font-semibold text-gray-900 dark:text-white">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Favorite Restaurant</span>
                      <span className="font-semibold text-gray-900 dark:text-white">Pizza Palace</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-300">Total Spent</span>
                      <span className="font-semibold text-gray-900 dark:text-white">$248.76</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Order History */}
              <div className="lg:col-span-2">
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <div className="p-6 border-b dark:border-gray-700">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Order History
                    </h2>
                  </div>

                  <div className="divide-y dark:divide-gray-700">
                    {orders.map((order, index) => (
                      <motion.div
                        key={order.id}
                        className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {order.id}
                              </h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                order.status === 'Delivered' 
                                  ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                                  : 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 font-medium mb-1">
                              {order.restaurant}
                            </p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">
                              {order.items.join(', ')}
                            </p>
                            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{order.date}</span>
                              </div>
                              <span className="font-semibold text-gray-900 dark:text-white">
                                ${order.total.toFixed(2)}
                              </span>
                            </div>
                          </div>
                          <button className="ml-4 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            Reorder
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {orders.length === 0 && (
                    <div className="p-12 text-center">
                      <div className="text-6xl mb-4">🍽️</div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        No orders yet
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        Start exploring restaurants and place your first order!
                      </p>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default ProfilePage;