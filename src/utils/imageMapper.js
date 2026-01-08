// Utility function to map product/category names to actual image filenames
// Images are in public/images/ folder

// Direct mapping for products based on actual filenames from MobilePhoneKW_Pics
export const productImageMap = {
  'Tempered Glass Screen Protector': '/images/IphoneScreenProtector.jpg',
  'HD Screen Protector': '/images/IphoneScreenProtector.jpg',
  'Premium Silicone Case': '/images/SiliconeCase.jpg',
  'Leather Phone Case': '/images/LeatherPhoneCase.jpg',
  'Fast Charging Cable': '/images/FastChargingCase.jpg',
  'USB-C to Lightning Cable': '/images/UBC-CToLightningCable.jpg',
  'Camera Lens Protector': '/images/IphoneCameraLensProtector.jpg',
  'Wireless Charging Pad': '/images/WirelessChargingPad.jpg',
  'Adjustable Phone Stand': '/images/AdjustablePhoneStand.jpg',
  'Magnetic Car Mount': '/images/MagneticCarMount.jpg',
  'Wireless Earbuds': '/images/WirelessEarbuds.png',
  'Portable Power Bank': '/images/PortablePowerBank.jpg',
}

// Direct mapping for categories (using product images as category images)
export const categoryImageMap = {
  'Screen Protectors': '/images/IphoneScreenProtector.jpg',
  'Phone Cases': '/images/SiliconeCase.jpg',
  'Chargers & Cables': '/images/FastChargingCase.jpg',
  'Chargers': '/images/FastChargingCase.jpg',
  'Lens Protectors': '/images/IphoneCameraLensProtector.jpg',
  'Phone Stands': '/images/AdjustablePhoneStand.jpg',
  'Stands': '/images/AdjustablePhoneStand.jpg',
  'Wireless Chargers': '/images/WirelessChargingPad.jpg',
  'Earbuds & Headphones': '/images/WirelessEarbuds.png',
  'Earbuds': '/images/WirelessEarbuds.png',
  'Power Banks': '/images/PortablePowerBank.jpg',
}

// Get product image with fallback
export const getProductImage = (productName) => {
  const imagePath = productImageMap[productName]
  if (imagePath) {
    return imagePath
  }
  // Fallback to first available image
  return '/images/IphoneScreenProtector.jpg'
}

// Get category image with fallback
export const getCategoryImage = (categoryName) => {
  const imagePath = categoryImageMap[categoryName]
  if (imagePath) {
    return imagePath
  }
  // Fallback to first available image
  return '/images/SiliconeCase.jpg'
}
