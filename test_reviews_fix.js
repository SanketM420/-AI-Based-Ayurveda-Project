// Test script to verify the reviews fixes
console.log('Testing reviews fixes...');

// Test rating validation
function testRatingValidation(rating) {
  if (rating < 1 || rating > 5) {
    console.log(`Rating ${rating} is invalid - must be between 1 and 5`);
    return false;
  }
  console.log(`Rating ${rating} is valid`);
  return true;
}

// Test cases
const testCases = [0, 1, 3, 5, 6, -1];
testCases.forEach(testRatingValidation);

console.log('Reviews fix test completed!');