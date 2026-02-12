// app.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Simple endpoint
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Example testable function
function add(a, b) {
  return a + b;
}

// Export for testing
module.exports = { add };

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
