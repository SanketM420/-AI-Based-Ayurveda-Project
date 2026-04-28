// Test script to verify all sections are working properly

// Test 1: Check if Django backend is accessible
console.log('Testing Django backend accessibility...');
fetch('http://localhost:8000/api/assessment/questions/')
  .then(response => {
    if (response.ok) {
      console.log('✅ Django backend is accessible');
      return response.json();
    } else {
      console.log('❌ Django backend is not accessible');
      throw new Error('Django backend error');
    }
  })
  .then(data => {
    if (data.questions && Array.isArray(data.questions)) {
      console.log('✅ Assessment questions endpoint is working');
    } else {
      console.log('❌ Assessment questions endpoint is not returning expected data');
    }
  })
  .catch(error => {
    console.log('❌ Error accessing Django backend:', error.message);
  });

// Test 2: Check if Express server is accessible
console.log('\nTesting Express server accessibility...');
fetch('http://localhost:4000/health')
  .then(response => {
    if (response.ok) {
      console.log('✅ Express server is accessible');
      return response.json();
    } else {
      console.log('❌ Express server is not accessible');
      throw new Error('Express server error');
    }
  })
  .then(data => {
    if (data.ok && data.service) {
      console.log('✅ Express server health check passed');
    } else {
      console.log('❌ Express server health check failed');
    }
  })
  .catch(error => {
    console.log('❌ Error accessing Express server:', error.message);
  });

// Test 3: Check if frontend is accessible
console.log('\nTesting frontend accessibility...');
fetch('http://localhost:3000')
  .then(response => {
    if (response.ok) {
      console.log('✅ Frontend is accessible');
    } else {
      console.log('❌ Frontend is not accessible');
    }
  })
  .catch(error => {
    console.log('❌ Error accessing frontend:', error.message);
  });

console.log('\nTest completed. Please check the results above.');