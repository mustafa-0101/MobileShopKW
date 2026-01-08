import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductImage } from '../utils/imageMapper'

const FeaturedProducts = () => {
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const [addedItems, setAddedItems] = useState({})

  const products = [
    {
      id: 1,
      name: 'Tempered Glass Screen Protector',
      category: 'Screen Protectors',
      price: '5.500 KD',
      originalPrice: '8.000 KD',
      discount: 31,
      image: getProductImage('Tempered Glass Screen Protector'),
      description: 'Ultra-clear, bubble-free installation',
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
      description: 'Soft-touch finish with perfect fit',
      featured: true,
      onSale: true
    },
    {
      id: 3,
      name: 'Fast Charging Cable',
      category: 'Chargers & Cables',
      price: '4.500 KD',
      originalPrice: '6.500 KD',
      discount: 31,
      image: getProductImage('Fast Charging Cable'),
      description: 'USB-C, supports fast charging',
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
      description: 'Crystal clear, scratch-resistant',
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
      description: '10W fast wireless charging',
      featured: true,
      onSale: true
    },
    {
      id: 6,
      name: 'Adjustable Phone Stand',
      category: 'Phone Stands',
      price: '7.500 KD',
      originalPrice: '10.000 KD',
      discount: 25,
      image: getProductImage('Adjustable Phone Stand'),
      description: '360° rotation, multiple angles',
      featured: true,
      onSale: true
    },
    {
      id: 7,
      name: 'Wireless Earbuds',
      category: 'Earbuds & Headphones',
      price: '25.000 KD',
      originalPrice: '35.000 KD',
      discount: 29,
      image: getProductImage('Wireless Earbuds'),
      description: 'Premium sound quality, noise canceling',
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
      description: '20000mAh, fast charging support',
      featured: true,
      onSale: true
    }
  ]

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
        staggerChildren: 0.08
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
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-lg md:text-xl text-gray-600">Our most popular accessories</p>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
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
                    console.error('❌ Image failed to load:', product.image)
                    console.error('Product:', product.name)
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

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 md:mt-12"
        >
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-base md:text-lg px-8 py-4"
            >
              View All Products
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProducts
