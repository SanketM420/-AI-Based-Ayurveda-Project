// Test script to verify the reviews functionality
async function testReviews() {
  try {
    console.log('Testing reviews functionality...');
    
    // First, login to get a token
    const loginResponse = await fetch('http://localhost:8000/api/token/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'testuser',
        password: 'testpassword'
      })
    });
    
    if (!loginResponse.ok) {
      throw new Error('Login failed');
    }
    
    const loginData = await loginResponse.json();
    const token = loginData.access;
    
    // Test getting reviews
    const reviewsResponse = await fetch('http://localhost:8000/api/reviews/', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const reviewsData = await reviewsResponse.json();
    console.log('Reviews data:', reviewsData);
    
    // Test submitting a review
    const submitResponse = await fetch('http://localhost:8000/api/reviews/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        rating: 5,
        comment: 'Great service!'
      })
    });
    
    if (!submitResponse.ok) {
      throw new Error('Failed to submit review');
    }
    
    const submitData = await submitResponse.json();
    console.log('Submitted review:', submitData);
    
    console.log('Reviews feature is working correctly!');
  } catch (error) {
    console.error('Error testing reviews:', error);
  }
}

testReviews();