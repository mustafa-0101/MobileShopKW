# 🚀 Deploy via GitHub - Step by Step

## Step 1: Initialize Git Repository

Run these commands in Terminal:

```bash
cd "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW"

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - MobileShop KW website"
```

## Step 2: Create GitHub Repository

1. **Go to:** https://github.com
2. **Sign in** (or create account if needed)
3. **Click the "+" icon** (top right) → **"New repository"**
4. **Repository name:** `mobileshopkw` (or any name you like)
5. **Description:** "Mobile phone accessories e-commerce website"
6. **Make it:** Public or Private (your choice)
7. **DO NOT** check "Initialize with README" (we already have files)
8. **Click "Create repository"**

## Step 3: Push to GitHub

After creating the repo, GitHub will show you commands. Use these:

```bash
cd "/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/mobileshopkw.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Note:** You'll be asked for your GitHub username and password/token.

## Step 4: Deploy to Vercel from GitHub

1. **Go to:** https://vercel.com
2. **Sign in** (use GitHub to sign in - makes it easier)
3. **Click "Add New..." → "Project"**
4. **Import from GitHub:**
   - You'll see your `mobileshopkw` repository
   - Click "Import" next to it
5. **Configure Project:**
   - Framework Preset: **Vite** (should auto-detect)
   - Root Directory: **./** (leave as is)
   - Build Command: **npm run build** (should be auto-filled)
   - Output Directory: **dist** (should be auto-filled)
6. **Click "Deploy"**
7. **Wait 1-2 minutes** for deployment
8. **Get your live URL!** 🎉

## Step 5: Share with Client

You'll get a URL like:
```
https://mobileshopkw.vercel.app
```

Share this with your client!

---

## 🔄 Future Updates

After making changes:

```bash
git add .
git commit -m "Updated website"
git push
```

Vercel will automatically redeploy! ✨

---

## 💡 Tips

- **GitHub sign-in on Vercel** makes it super easy
- **Automatic deployments** - every push updates the live site
- **Free forever** for personal projects
- **Custom domain** option available later
