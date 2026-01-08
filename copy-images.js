
const fs = require('fs');
const path = require('path');

const sourceDir = '/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics';
const destDir = path.join(__dirname, 'public', 'images');

// Create destination directory if it doesn't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Copy all image files
try {
  const files = fs.readdirSync(sourceDir);
  const imageFiles = files.filter(file => 
    /\.(jpg|jpeg|png|JPG|JPEG|PNG)$/i.test(file)
  );

  console.log(`Found ${imageFiles.length} image files`);
  
  imageFiles.forEach(file => {
    const sourcePath = path.join(sourceDir, file);
    const destPath = path.join(destDir, file);
    fs.copyFileSync(sourcePath, destPath);
    console.log(`✓ Copied: ${file}`);
  });

  console.log(`\n✅ Successfully copied ${imageFiles.length} images to ${destDir}`);
  console.log('\nFiles in destination:');
  fs.readdirSync(destDir).forEach(file => {
    console.log(`  - ${file}`);
  });
} catch (error) {
  console.error('Error copying images:', error.message);
  process.exit(1);
}

