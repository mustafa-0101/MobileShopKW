#!/bin/bash
# Script to copy images from MobilePhoneKW_Pics to public/images

SOURCE_DIR="/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics"
DEST_DIR="/Users/dr.mustafa/Desktop/Lunox Solutions/MobileShopKW/public/images"

if [ -d "$SOURCE_DIR" ]; then
    echo "Copying images from $SOURCE_DIR to $DEST_DIR..."
    cp "$SOURCE_DIR"/*.jpg "$DEST_DIR/" 2>/dev/null
    cp "$SOURCE_DIR"/*.png "$DEST_DIR/" 2>/dev/null
    cp "$SOURCE_DIR"/*.JPG "$DEST_DIR/" 2>/dev/null
    cp "$SOURCE_DIR"/*.PNG "$DEST_DIR/" 2>/dev/null
    echo "Images copied successfully!"
    ls -lh "$DEST_DIR"
else
    echo "Source directory not found: $SOURCE_DIR"
fi

