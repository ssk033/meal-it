import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);

const requiredPackages = [
  '@radix-ui/react-dialog',
  '@radix-ui/react-select',
  '@radix-ui/react-scroll-area',
] as const;

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageJsonPath = path.join(root, 'package.json');

console.log('Checking for required dependencies...');

try {
  const packageJson = JSON.parse(
    fs.readFileSync(packageJsonPath, 'utf8'),
  ) as { dependencies?: Record<string, string> };

  const dependencies = packageJson.dependencies ?? {};
  const missingPackages = requiredPackages.filter((pkg) => !dependencies[pkg]);

  if (missingPackages.length === 0) {
    console.log('✅ All required dependencies are present in package.json.');
  } else {
    console.log('❌ The following dependencies are missing from package.json:');
    missingPackages.forEach((pkg) => console.log(`   - ${pkg}`));
    console.log('\nPlease install them with:');
    console.log(`npm install ${missingPackages.join(' ')}`);
  }

  console.log('\nChecking for package installations in node_modules...');

  const installedMissing = requiredPackages.filter((pkg) => {
    try {
      require.resolve(pkg);
      return false;
    } catch {
      return true;
    }
  });

  if (installedMissing.length === 0) {
    console.log('✅ All required packages are properly installed.');
  } else {
    console.log(
      '❌ The following packages are in package.json but may not be installed:',
    );
    installedMissing.forEach((pkg) => console.log(`   - ${pkg}`));
    console.log('\nPlease install them with:');
    console.log('npm install');
  }
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error('Error checking dependencies:', message);
  process.exitCode = 1;
}
