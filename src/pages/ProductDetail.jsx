import React, { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { getProductImage } from '../utils/imageMapper'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  // Product data - in a real app, this would come from an API
  const allProducts = [
    {
      id: 1,
      name: 'Tempered Glass Screen Protector',
      category: 'Screen Protectors',
      price: '5.500 KD',
      originalPrice: '8.000 KD',
      discount: 31,
      image: getProductImage('Tempered Glass Screen Protector'),
      description: 'Ultra-clear, bubble-free installation with 9H hardness',
      fullDescription: 'Protect your device with our premium tempered glass screen protector. Features 9H hardness rating for maximum scratch resistance, ultra-clear clarity, and easy bubble-free installation. Includes all necessary installation tools.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        '9H Hardness Rating',
        'Bubble-Free Installation',
        'Ultra-Clear Clarity',
        'Fingerprint Resistant',
        'Easy to Clean'
      ]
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
      fullDescription: 'Premium silicone case with soft-touch finish that feels great in your hand. Provides excellent drop protection while maintaining a slim profile. Perfect fit with precise cutouts for all ports and buttons.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        'Soft-Touch Finish',
        'Drop Protection',
        'Slim Profile',
        'Precise Cutouts',
        'Easy Installation'
      ]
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
      fullDescription: 'High-quality fast charging cable that supports up to 100W power delivery. Durable construction with reinforced connectors. Compatible with all USB-C devices including phones, tablets, and laptops.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        '100W Fast Charging',
        'USB-C Compatible',
        'Durable Construction',
        'Reinforced Connectors',
        '6ft Length'
      ]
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
      fullDescription: 'Protect your camera lenses from scratches and damage with our crystal clear lens protectors. Maintains 100% photo quality while providing maximum protection. Easy to install and remove.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        'Crystal Clear',
        'Scratch Resistant',
        '100% Photo Quality',
        'Easy Installation',
        'Multi-Lens Support'
      ]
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
      fullDescription: 'Fast wireless charging pad with 10W power output. Features LED indicator to show charging status. Compatible with all Qi-enabled devices. Sleek design that fits perfectly on your desk or nightstand.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        '10W Fast Charging',
        'Qi-Compatible',
        'LED Indicator',
        'Sleek Design',
        'Non-Slip Base'
      ]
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
      fullDescription: 'Adjustable phone stand with 360° rotation capability. Multiple viewing angles for comfortable use. Sturdy base keeps your device secure. Perfect for video calls, watching content, or hands-free use.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        '360° Rotation',
        'Multiple Angles',
        'Sturdy Base',
        'Universal Compatibility',
        'Foldable Design'
      ]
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
      fullDescription: 'Premium wireless earbuds with active noise canceling technology. Crystal clear audio quality with deep bass. Long battery life with charging case. Comfortable fit for extended use.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        'Active Noise Canceling',
        'Premium Sound Quality',
        'Long Battery Life',
        'Charging Case Included',
        'Comfortable Fit'
      ]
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
      fullDescription: 'High-capacity portable power bank with 20000mAh battery. Supports fast charging for quick device charging. Compact design that fits easily in your bag. Multiple USB ports for charging multiple devices.',
      featured: true,
      onSale: true,
      inStock: true,
      specifications: [
        '20000mAh Capacity',
        'Fast Charging Support',
        'Multiple USB Ports',
        'Compact Design',
        'LED Power Indicator'
      ]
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
      fullDescription: 'HD screen protector with anti-fingerprint coating. Maintains crystal clear display quality while protecting your screen. Easy installation with alignment tools included.',
      featured: false,
      onSale: true,
      inStock: true,
      specifications: [
        'HD Clarity',
        'Anti-Fingerprint',
        'Easy Installation',
        'Crystal Clear',
        'Alignment Tools Included'
      ]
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
      fullDescription: 'Premium genuine leather phone case with built-in card slots. Elegant design that ages beautifully. Provides excellent protection while maintaining a professional appearance.',
      featured: false,
      onSale: true,
      inStock: true,
      specifications: [
        'Genuine Leather',
        'Card Slots',
        'Elegant Design',
        'Professional Look',
        'Excellent Protection'
      ]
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
      fullDescription: 'Strong magnetic car mount for secure phone placement while driving. Easy one-handed operation. Adjustable viewing angle. Compatible with all phone sizes.',
      featured: false,
      onSale: true,
      inStock: true,
      specifications: [
        'Strong Magnetic Hold',
        'One-Handed Operation',
        'Adjustable Angle',
        'Universal Compatibility',
        'Vent or Dashboard Mount'
      ]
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
      fullDescription: 'USB-C to Lightning cable for fast charging your iPhone or iPad. MFi certified for guaranteed compatibility. Durable construction with reinforced stress points.',
      featured: false,
      onSale: true,
      inStock: true,
      specifications: [
        'MFi Certified',
        'Fast Charging',
        'iPhone & iPad Compatible',
        'Durable Construction',
        '6ft Length'
      ]
    }
  ]

  const product = allProducts.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="min-h-screen py-12 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Product Not Found</h2>
          <Link to="/products" className="btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8 md:py-12"
    >
      <div className="container mx-auto px-4">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="mb-6 text-gray-600 hover:text-primary-600 flex items-center gap-2 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative bg-gray-100 rounded-xl overflow-hidden aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/800x800/0ea5e9/ffffff?text=${encodeURIComponent(product.name)}`
                }}
              />
              {product.onSale && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  -{product.discount}%
                </div>
              )}
              {product.featured && (
                <div className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  Featured
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <span className="text-sm text-primary-600 font-semibold uppercase tracking-wide">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
                {product.name}
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              {product.onSale && (
                <span className="text-xl text-gray-500 line-through">
                  {product.originalPrice}
                </span>
              )}
              <span className="text-4xl font-bold text-primary-600">
                {product.price}
              </span>
            </div>

            {/* Full Description */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Specifications</h3>
              <ul className="space-y-2">
                {product.specifications.map((spec, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center gap-4">
                <label className="font-semibold text-gray-900">Quantity:</label>
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
                  >
                    −
                  </motion.button>
                  <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-primary-600 text-white hover:bg-primary-700 flex items-center justify-center font-bold"
                  >
                    +
                  </motion.button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
                  addedToCart
                    ? 'bg-green-500 text-white'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {addedToCart ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Added to Cart!
                  </span>
                ) : (
                  `Add to Cart - ${product.price}`
                )}
              </motion.button>

              <Link to="/cart">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-lg font-semibold text-lg border-2 border-primary-600 text-primary-600 hover:bg-primary-50 transition-colors"
                >
                  View Cart
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductDetail

