# Image Setup Verification

## Step 1: Verify Images Are Copied

Run this command to check if images exist:
```bash
ls -la "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images/"
```

You should see these files:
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

## Step 2: Copy Images (if missing)

If images are missing, run:
```bash
"/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/setup-images.sh"
```

Or manually copy:
```bash
cp "/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics"/*.{jpg,png,JPG,PNG} "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images/"
```

## Step 3: Restart Dev Server

After copying images, **restart your dev server**:
1. Stop the current server (Ctrl+C)
2. Run: `npm run dev`
3. Hard refresh browser (Cmd+Shift+R or Ctrl+Shift+R)

## Step 4: Check Browser Console

Open browser DevTools (F12) and check:
- Console tab for any 404 errors
- Network tab to see if images are being requested
- Look for requests to `/images/...`

## Troubleshooting

If images still don't show:
1. Check that filenames match exactly (case-sensitive)
2. Verify images are in `public/images/` not `src/images/`
3. Clear browser cache
4. Check Vite is serving from the correct public directory

