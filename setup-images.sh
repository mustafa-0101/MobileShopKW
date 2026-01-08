#!/bin/bash

SOURCE="/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics"
DEST="/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images"

echo "Copying images from $SOURCE to $DEST..."

# Create destination if it doesn't exist
mkdir -p "$DEST"

# Copy all image files
if [ -d "$SOURCE" ]; then
    cp "$SOURCE"/*.jpg "$DEST/" 2>/dev/null
    cp "$SOURCE"/*.png "$DEST/" 2>/dev/null
    cp "$SOURCE"/*.JPG "$DEST/" 2>/dev/null
    cp "$SOURCE"/*.PNG "$DEST/" 2>/dev/null
    
    echo "Images copied!"
    echo ""
    echo "Files in destination:"
    ls -lh "$DEST"
else
    echo "ERROR: Source directory not found: $SOURCE"
    exit 1
fi

