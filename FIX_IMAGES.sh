#!/bin/bash

SOURCE="/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics"
DEST="/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images"

echo "=========================================="
echo "Copying Images to Project"
echo "=========================================="
echo ""
echo "Source: $SOURCE"
echo "Destination: $DEST"
echo ""

# Check source exists
if [ ! -d "$SOURCE" ]; then
    echo "❌ ERROR: Source directory not found!"
    exit 1
fi

# Create destination
mkdir -p "$DEST"
echo "✓ Destination directory ready"
echo ""

# Copy images
echo "Copying images..."
cp "$SOURCE"/*.jpg "$DEST/" 2>/dev/null && echo "✓ Copied .jpg files"
cp "$SOURCE"/*.png "$DEST/" 2>/dev/null && echo "✓ Copied .png files"
cp "$SOURCE"/*.JPG "$DEST/" 2>/dev/null && echo "✓ Copied .JPG files"
cp "$SOURCE"/*.PNG "$DEST/" 2>/dev/null && echo "✓ Copied .PNG files"
echo ""

# List copied files
echo "Files in destination:"
ls -lh "$DEST" | tail -n +2
echo ""

echo "=========================================="
echo "✅ Images copied successfully!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Restart your dev server (Ctrl+C then 'npm run dev')"
echo "2. Hard refresh your browser (Cmd+Shift+R or Ctrl+Shift+R)"
echo ""

