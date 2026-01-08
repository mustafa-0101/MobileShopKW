# Image Setup Instructions

## Step 1: Copy Images to Project

You need to copy the images from `MobilePhoneKW_Pics` to the project's `public/images/` folder.

### Using Finder (Easiest):
1. Open Finder
2. Go to: `/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics`
3. Select ALL image files (Cmd+A)
4. Copy them (Cmd+C)
5. Go to: `/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images/`
6. Paste them (Cmd+V)

### Using Terminal:
```bash
cp "/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics"/*.{jpg,png,JPG,PNG} "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images/"
```

## Step 2: Verify Images Are Copied

Check that these files exist in `public/images/`:
- AdjustablePhoneStand.jpg
- FastChargingCase.jpg
- IphoneCameraLensProtector.jpg
- IphoneScreenProtector.jpg
- LeatherPhoneCase.jpg
- MagneticCarMount.jpg
- PortablePowerBank.jpg
- SiliconeCase.jpg
- UBC-CToLightningCable.jpg
- WirelessChargingPad.jpg
- WirelessEarbuds.png

## Step 3: Restart Dev Server

After copying images, restart your dev server:
```bash
cd "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW"
npm run dev
```

## Image Mappings

The following products use these images:
- **Tempered Glass Screen Protector** → `IphoneScreenProtector.jpg`
- **Premium Silicone Case** → `SiliconeCase.jpg`
- **Fast Charging Cable** → `FastChargingCase.jpg`
- **Camera Lens Protector** → `IphoneCameraLensProtector.jpg`
- **Wireless Charging Pad** → `WirelessChargingPad.jpg`
- **Adjustable Phone Stand** → `AdjustablePhoneStand.jpg`
- **Wireless Earbuds** → `WirelessEarbuds.png`
- **Portable Power Bank** → `PortablePowerBank.jpg`
- **Leather Phone Case** → `LeatherPhoneCase.jpg`
- **Magnetic Car Mount** → `MagneticCarMount.jpg`
- **USB-C to Lightning Cable** → `UBC-CToLightningCable.jpg`

