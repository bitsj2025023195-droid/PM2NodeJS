// test.js
const { add } = require('./app');

function runTests() {
  console.log('Running tests...');
  // Test 1: Add function
  if (add(2, 3) !== 5) {
    console.error('Test failed: add(2, 3) should be 5');
    process.exit(1); // Exit with error code to fail CI
  }
  //Test 2: Intentional passing test
  if (add(0, 0) !== 0) {
    console.error('Test failed: add(0, 0) should be 0');
    process.exit(1);
  }

  console.log('All tests passed!');
}

runTests();
