# 🚀 Start Local Server

## Quick Start

1. **Open Terminal**
2. **Navigate to project:**
   ```bash
   cd "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW"
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and go to:**
   ```
   http://localhost:5173
   ```

## If Port 5173 is Busy

If you get an error about the port being in use:

```bash
# Kill existing process
pkill -f vite

# Or use a different port
npm run dev -- --port 3000
```

Then visit: `http://localhost:3000`

## Troubleshooting

**If localhost doesn't work:**
- Try: `http://127.0.0.1:5173`
- Check if the server is running (you should see output in terminal)
- Make sure you're in the correct directory
- Restart the server: Press `Ctrl+C` then run `npm run dev` again

## Server Status

The server should show:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Then open `http://localhost:5173` in your browser!

