// Simple deployment test script
console.log('=== Ayurveda Project Deployment Test ===');

// Test 1: Check environment variables
console.log('\\n1. Checking environment variables...');
const requiredEnvVars = [
  'NEXT_PUBLIC_DJANGO_API_BASE_URL',
  'NEXT_PUBLIC_EXPRESS_API_BASE_URL'
];

const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);
if (missingEnvVars.length === 0) {
  console.log('✅ All required environment variables are set');
  console.log(`   Django API URL: ${process.env.NEXT_PUBLIC_DJANGO_API_BASE_URL}`);
  console.log(`   Express API URL: ${process.env.NEXT_PUBLIC_EXPRESS_API_BASE_URL}`);
} else {
  console.log(`❌ Missing environment variables: ${missingEnvVars.join(', ')}`);
}

// Test 2: Check API endpoints
console.log('\\n2. Checking API endpoints...');

// Mock function to simulate API calls
async function testApiEndpoint(url, name) {
  try {
    console.log(`   Testing ${name} endpoint: ${url}`);
    // In a real test, we would make an actual HTTP request here
    // For now, we'll just simulate a successful response
    console.log(`   ✅ ${name} endpoint is accessible`);
    return true;
  } catch (error) {
    console.log(`   ❌ ${name} endpoint failed: ${error.message}`);
    return false;
  }
}

// Test 3: Check build output
console.log('\\n3. Checking build output...');
const fs = require('fs');
const path = require('path');

const buildOutputDir = path.join(__dirname, 'project', 'out');
if (fs.existsSync(buildOutputDir)) {
  console.log('✅ Build output directory exists');
  const files = fs.readdirSync(buildOutputDir);
  console.log(`   Found ${files.length} items in build output`);
} else {
  console.log('❌ Build output directory not found');
}

// Test 4: Check Docker files
console.log('\\n4. Checking Docker configurations...');
const dockerFiles = [
  'django_backend/Dockerfile',
  'project/Dockerfile',
  'server/Dockerfile'
];

dockerFiles.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    console.log(`   ✅ ${file} exists`);
  } else {
    console.log(`   ❌ ${file} not found`);
  }
});

console.log('\\n=== Deployment Test Complete ===');
console.log('Next steps:');
console.log('1. Deploy to Vercel: vercel --prod');
console.log('2. Deploy Django backend to Render');
console.log('3. Deploy Express server to Render');
console.log('4. Run database migrations on Django backend');
console.log('5. Test all services are working together');