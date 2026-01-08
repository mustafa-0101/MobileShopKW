import React from 'react'
import { motion } from 'framer-motion'
import SlidingBanner from '../components/SlidingBanner'
import Categories from '../components/Categories'
import FeaturedProducts from '../components/FeaturedProducts'

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <SlidingBanner />
      <Categories />
      <FeaturedProducts />
    </motion.div>
  )
}

export default Home

