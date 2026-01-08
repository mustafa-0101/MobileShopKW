# Troubleshooting Guide

## If localhost isn't working:

1. **Stop any running dev servers:**
   ```bash
   # Press Ctrl+C in the terminal where the server is running
   # Or kill the process:
   pkill -f vite
   ```

2. **Restart the dev server:**
   ```bash
   cd "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW"
   npm run dev
   ```

3. **Check the terminal output** - you should see:
   ```
   VITE v5.x.x  ready in xxx ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

4. **Open your browser** and go to: `http://localhost:5173`

5. **If you see a blank page:**
   - Open browser DevTools (F12 or Cmd+Option+I)
   - Check the Console tab for errors
   - Check the Network tab to see if files are loading

6. **Common issues:**
   - Port 5173 already in use: Change port with `npm run dev -- --port 3000`
   - Module not found: Run `npm install` again
   - Images not showing: Make sure images are in `public/images/` folder

## Copy Images (if needed):

```bash
cp "/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics"/*.{jpg,png,JPG,PNG} "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images/"
```

