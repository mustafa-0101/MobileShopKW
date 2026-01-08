import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getCategoryImage } from '../utils/imageMapper'

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Screen Protectors',
      description: 'Crystal clear protection for your device screen',
      image: getCategoryImage('Screen Protectors'),
      count: 24,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'Phone Cases',
      description: 'Stylish protection for every phone model',
      image: getCategoryImage('Phone Cases'),
      count: 48,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 3,
      name: 'Chargers & Cables',
      description: 'Fast charging solutions for all devices',
      image: getCategoryImage('Chargers & Cables'),
      count: 32,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      name: 'Lens Protectors',
      description: 'Keep your camera lenses safe and scratch-free',
      image: getCategoryImage('Lens Protectors'),
      count: 18,
      color: 'from-red-500 to-red-600'
    },
    {
      id: 5,
      name: 'Phone Stands',
      description: 'Perfect viewing angles for work and entertainment',
      image: getCategoryImage('Phone Stands'),
      count: 15,
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      id: 6,
      name: 'Wireless Chargers',
      description: 'Cable-free charging convenience',
      image: getCategoryImage('Wireless Chargers'),
      count: 12,
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      id: 7,
      name: 'Earbuds & Headphones',
      description: 'Premium audio accessories for your device',
      image: getCategoryImage('Earbuds & Headphones'),
      count: 28,
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 8,
      name: 'Power Banks',
      description: 'Charge your devices on the go',
      image: getCategoryImage('Power Banks'),
      count: 20,
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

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
          className="text-center mb-8 md:mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Shop by Category</h1>
          <p className="text-lg md:text-xl text-gray-600">Find the perfect accessory for your device</p>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.03 }}
              className="card cursor-pointer overflow-hidden group"
            >
              <Link to="/products" className="block">
                <div className="relative h-48 md:h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/600x600/0ea5e9/ffffff?text=${encodeURIComponent(category.name)}`
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{category.name}</h3>
                    <p className="text-sm md:text-base text-white/90 mb-2">{category.description}</p>
                    <span className="text-xs md:text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
                      {category.count} Products
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Categories

