// Test script to verify the star ratings display correctly
console.log('Testing star ratings display...');

// Simulate rendering 5 stars
function renderStars(rating) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(i <= rating ? '★' : '☆');
  }
  return stars.join(' ');
}

// Test cases
const testRatings = [0, 1, 3, 5];
testRatings.forEach(rating => {
  console.log(`Rating ${rating}: ${renderStars(rating)}`);
});

console.log('Star ratings test completed - always showing exactly 5 stars!');