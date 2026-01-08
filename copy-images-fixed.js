const fs = require('fs');
const path = require('path');

const sourceDir = '/Users/dr.mustafa/Desktop/MobilePhoneKW_Pics';
const destDir = path.join(__dirname, 'public', 'images');

console.log('Source:', sourceDir);
console.log('Destination:', destDir);
console.log('');

// Check if source exists
if (!fs.existsSync(sourceDir)) {
  console.error('❌ ERROR: Source directory not found:', sourceDir);
  process.exit(1);
}

// Create destination if it doesn't exist
if (!fs.existsSync(destDir)) {
  console.log('Creating destination directory...');
  fs.mkdirSync(destDir, { recursive: true });
}

// Get all files from source
let files;
try {
  files = fs.readdirSync(sourceDir);
} catch (error) {
  console.error('❌ ERROR reading source directory:', error.message);
  process.exit(1);
}

// Filter image files
const imageFiles = files.filter(file => 
  /\.(jpg|jpeg|png|JPG|JPEG|PNG)$/i.test(file)
);

console.log(`Found ${imageFiles.length} image files:`);
imageFiles.forEach(file => console.log(`  - ${file}`));
console.log('');

// Copy files
let copiedCount = 0;
imageFiles.forEach(file => {
  try {
    const sourcePath = path.join(sourceDir, file);
    const destPath = path.join(destDir, file);
    fs.copyFileSync(sourcePath, destPath);
    console.log(`✓ Copied: ${file}`);
    copiedCount++;
  } catch (error) {
    console.error(`❌ Failed to copy ${file}:`, error.message);
  }
});

console.log('');
console.log(`✅ Successfully copied ${copiedCount}/${imageFiles.length} images`);
console.log('');

// Verify copied files
console.log('Verifying copied files:');
try {
  const destFiles = fs.readdirSync(destDir);
  destFiles.forEach(file => {
    const filePath = path.join(destDir, file);
    const stats = fs.statSync(filePath);
    console.log(`  ✓ ${file} (${(stats.size / 1024).toFixed(2)} KB)`);
  });
} catch (error) {
  console.error('❌ ERROR verifying files:', error.message);
}

console.log('');
console.log('🎉 Done! Now restart your dev server: npm run dev');

