import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getCategoryImage } from '../utils/imageMapper'

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Screen Protectors',
      description: 'Crystal clear protection',
      image: getCategoryImage('Screen Protectors'),
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'Phone Cases',
      description: 'Stylish protection',
      image: getCategoryImage('Phone Cases'),
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 3,
      name: 'Chargers & Cables',
      description: 'Fast charging solutions',
      image: getCategoryImage('Chargers & Cables'),
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      name: 'Lens Protectors',
      description: 'Keep your camera safe',
      image: getCategoryImage('Lens Protectors'),
      color: 'from-red-500 to-red-600'
    },
    {
      id: 5,
      name: 'Phone Stands',
      description: 'Perfect viewing angles',
      image: getCategoryImage('Phone Stands'),
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      id: 6,
      name: 'Wireless Chargers',
      description: 'Cable-free charging',
      image: getCategoryImage('Wireless Chargers'),
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      id: 7,
      name: 'Earbuds & Headphones',
      description: 'Premium audio accessories',
      image: getCategoryImage('Earbuds & Headphones'),
      color: 'from-pink-500 to-pink-600'
    },
    {
      id: 8,
      name: 'Power Banks',
      description: 'Charge on the go',
      image: getCategoryImage('Power Banks'),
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
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-lg md:text-xl text-gray-600">Find the perfect accessory for your device</p>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.05 }}
              className="card cursor-pointer overflow-hidden group"
            >
              <Link to="/categories">
                <div className="relative h-32 md:h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/400x400/0ea5e9/ffffff?text=${encodeURIComponent(category.name)}`
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-70 group-hover:opacity-85 transition-opacity`} />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-white">
                    <h3 className="text-sm md:text-lg font-bold mb-1">{category.name}</h3>
                    <p className="text-xs md:text-sm text-white/90">{category.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Categories
