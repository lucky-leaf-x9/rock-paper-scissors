const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const packageJsonPath = path.join(__dirname, '..', 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

// Save original homepage
const originalHomepage = packageJson.homepage;

// Remove homepage for local build
delete packageJson.homepage;
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');

try {
  console.log('Building for local deployment (no homepage path)...');
  execSync('react-scripts build', { stdio: 'inherit' });
  console.log('\n✓ Build complete! You can now serve the build folder locally.');
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
} finally {
  // Restore original homepage
  packageJson.homepage = originalHomepage;
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');
  console.log('✓ Restored homepage field for GitHub Pages deployment.');
}

