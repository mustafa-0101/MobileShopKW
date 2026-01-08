import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const SaleBanner = () => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white py-2 md:py-3 relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 md:gap-4">
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-lg md:text-xl font-bold"
          >
            🔥
          </motion.span>
          <p className="text-sm md:text-base font-semibold text-center">
            Huge discount up to <span className="font-bold text-xl">70%</span>! 
          </p>
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-red-600 px-3 md:px-4 py-1 rounded-full text-xs md:text-sm font-bold hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </motion.button>
          </Link>
        </div>
      </div>
      
      {/* Animated background pattern */}
      <motion.div
        animate={{
          x: [0, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)',
        }}
      />
    </motion.div>
  )
}

export default SaleBanner

