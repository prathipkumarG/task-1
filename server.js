
const express = require('express');
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// In-memory data store
let submissions = [];

// Routes
app.get('/', (req, res) => {
  res.render('index', { submissions });
});

app.post('/submit', (req, res) => {
  const { name, email } = req.body;
  submissions.push({ name, email });
  res.redirect('/');
});

// Start the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
