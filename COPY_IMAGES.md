# How to Copy Images

Please copy the images from the MobilePhoneKW_Pics folder to the public/images folder:

**Option 1: Using Terminal**
```bash
cd "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW"
cp "/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics"/*.{jpg,png,JPG,PNG} public/images/
```

**Option 2: Using Finder (Mac)**
1. Open Finder
2. Navigate to: `/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics`
3. Select all image files (.jpg, .png)
4. Copy them (Cmd+C)
5. Navigate to: `/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images/`
6. Paste them (Cmd+V)

**Required Images:**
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

After copying, restart the dev server:
```bash
npm run dev
```

