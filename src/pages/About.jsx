import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  const features = [
    {
      icon: '✓',
      title: 'Premium Quality',
      description: 'We only stock the highest quality accessories from trusted brands'
    },
    {
      icon: '✓',
      title: 'Wide Selection',
      description: 'Hundreds of products for all major phone models'
    },
    {
      icon: '✓',
      title: 'Fast Shipping',
      description: 'Quick delivery across Kuwait with secure packaging'
    },
    {
      icon: '✓',
      title: 'Expert Support',
      description: 'Our team is here to help you find the perfect accessory'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen py-8 md:py-12"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About MobileShop KW</h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Your trusted destination for premium mobile phone accessories in Kuwait
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-10 mb-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              MobileShop KW was founded with a simple mission: to provide high-quality mobile phone accessories 
              to customers across Kuwait. We understand that your phone is an essential part of your daily life, 
              and protecting it with the right accessories is crucial.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From screen protectors to phone cases, chargers to lens protectors, we offer a comprehensive 
              range of products designed to keep your device safe, functional, and stylish. Our team carefully 
              selects each product to ensure it meets our high standards for quality and durability.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl shadow-xl p-6 md:p-10 text-white"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Why Choose Us?</h2>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Extensive product range for all major phone brands</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Competitive prices with regular promotions</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Fast and reliable shipping throughout Kuwait</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Excellent customer service and support</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">•</span>
                <span>Quality guarantee on all products</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default About

