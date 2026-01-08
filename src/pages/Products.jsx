import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductImage } from '../utils/imageMapper'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const [addedItems, setAddedItems] = useState({})

  const categories = ['all', 'Screen Protectors', 'Phone Cases', 'Chargers', 'Lens Protectors', 'Stands', 'Wireless Chargers', 'Earbuds', 'Power Banks']

  const products = [
    {
      id: 1,
      name: 'Tempered Glass Screen Protector',
      category: 'Screen Protectors',
      price: '5.500 KD',
      originalPrice: '8.000 KD',
      discount: 31,
      image: getProductImage('Tempered Glass Screen Protector'),
      description: 'Ultra-clear, bubble-free installation with 9H hardness',
      featured: true,
      onSale: true
    },
    {
      id: 2,
      name: 'Premium Silicone Case',
      category: 'Phone Cases',
      price: '8.000 KD',
      originalPrice: '12.000 KD',
      discount: 33,
      image: getProductImage('Premium Silicone Case'),
      description: 'Soft-touch finish with perfect fit and drop protection',
      featured: true,
      onSale: true
    },
    {
      id: 3,
      name: 'Fast Charging Cable',
      category: 'Chargers',
      price: '4.500 KD',
      originalPrice: '6.500 KD',
      discount: 31,
      image: getProductImage('Fast Charging Cable'),
      description: 'USB-C, supports fast charging up to 100W',
      featured: true,
      onSale: true
    },
    {
      id: 4,
      name: 'Camera Lens Protector',
      category: 'Lens Protectors',
      price: '6.000 KD',
      originalPrice: '9.000 KD',
      discount: 33,
      image: getProductImage('Camera Lens Protector'),
      description: 'Crystal clear, scratch-resistant lens protection',
      featured: true,
      onSale: true
    },
    {
      id: 5,
      name: 'Wireless Charging Pad',
      category: 'Wireless Chargers',
      price: '12.000 KD',
      originalPrice: '18.000 KD',
      discount: 33,
      image: getProductImage('Wireless Charging Pad'),
      description: '10W fast wireless charging with LED indicator',
      featured: true,
      onSale: true
    },
    {
      id: 6,
      name: 'Adjustable Phone Stand',
      category: 'Stands',
      price: '7.500 KD',
      originalPrice: '10.000 KD',
      discount: 25,
      image: getProductImage('Adjustable Phone Stand'),
      description: '360° rotation, multiple viewing angles',
      featured: true,
      onSale: true
    },
    {
      id: 7,
      name: 'Wireless Earbuds',
      category: 'Earbuds',
      price: '25.000 KD',
      originalPrice: '35.000 KD',
      discount: 29,
      image: getProductImage('Wireless Earbuds'),
      description: 'Premium sound quality with active noise canceling',
      featured: true,
      onSale: true
    },
    {
      id: 8,
      name: 'Portable Power Bank',
      category: 'Power Banks',
      price: '15.000 KD',
      originalPrice: '22.000 KD',
      discount: 32,
      image: getProductImage('Portable Power Bank'),
      description: '20000mAh capacity with fast charging support',
      featured: true,
      onSale: true
    },
    {
      id: 9,
      name: 'HD Screen Protector',
      category: 'Screen Protectors',
      price: '6.500 KD',
      originalPrice: '9.500 KD',
      discount: 32,
      image: getProductImage('HD Screen Protector'),
      description: 'High-definition clarity with anti-fingerprint coating',
      featured: false,
      onSale: true
    },
    {
      id: 10,
      name: 'Leather Phone Case',
      category: 'Phone Cases',
      price: '12.000 KD',
      originalPrice: '18.000 KD',
      discount: 33,
      image: getProductImage('Leather Phone Case'),
      description: 'Genuine leather with card slots',
      featured: false,
      onSale: true
    },
    {
      id: 11,
      name: 'Magnetic Car Mount',
      category: 'Stands',
      price: '9.000 KD',
      originalPrice: '13.000 KD',
      discount: 31,
      image: getProductImage('Magnetic Car Mount'),
      description: 'Strong magnetic hold for car use',
      featured: false,
      onSale: true
    },
    {
      id: 12,
      name: 'USB-C to Lightning Cable',
      category: 'Chargers',
      price: '5.000 KD',
      originalPrice: '7.500 KD',
      discount: 33,
      image: getProductImage('USB-C to Lightning Cable'),
      description: 'Compatible with iPhone and iPad',
      featured: false,
      onSale: true
    }
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  const handleAddToCart = (product) => {
    addToCart(product)
    setAddedItems(prev => ({ ...prev, [product.id]: true }))
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }))
    }, 2000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">All Products</h1>
          <p className="text-lg md:text-xl text-gray-600">Browse our complete collection</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8 overflow-x-auto"
        >
          <div className="flex space-x-2 md:space-x-4 pb-4 min-w-max md:min-w-0 md:justify-center">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold text-sm md:text-base whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                layout
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => navigate(`/product/${product.id}`)}
                className="card group cursor-pointer relative overflow-hidden"
              >
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 md:h-64 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/500x500/0ea5e9/ffffff?text=${encodeURIComponent(product.name)}`
                    }}
                  />
                  
                  {product.onSale && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg z-10"
                    >
                      -{product.discount}%
                    </motion.div>
                  )}
                  
                  {product.featured && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-3 right-3 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg z-10"
                    >
                      Featured
                    </motion.span>
                  )}

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/20 flex items-center justify-center"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold shadow-lg"
                    >
                      Quick View
                    </motion.button>
                  </motion.div>
                </div>
                
                <div className="p-4 md:p-6">
                  <span className="text-xs text-primary-600 font-semibold uppercase tracking-wide">
                    {product.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mt-2 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  
                  <div className="flex items-center gap-2 mb-4">
                    {product.onSale && (
                      <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                    )}
                    <span className="text-xl md:text-2xl font-bold text-primary-600">{product.price}</span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleAddToCart(product)
                    }}
                    className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-all ${
                      addedItems[product.id]
                        ? 'bg-green-500 text-white'
                        : 'bg-primary-600 text-white hover:bg-primary-700'
                    }`}
                  >
                    {addedItems[product.id] ? (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Added!
                      </motion.span>
                    ) : (
                      'Add to Cart'
                    )}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-600 text-lg">No products found in this category.</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default Products
