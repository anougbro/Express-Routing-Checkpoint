const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// ===== CUSTOM MIDDLEWARE: Check Working Hours =====
// Only allow access Monday-Friday, 9 AM to 5 PM
const checkWorkingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  // Check if it's a weekday (Monday = 1 to Friday = 5)
  const isWeekday = day >= 1 && day <= 5;
  
  // Check if it's within working hours (9 to 17)
  const isWorkingHours = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHours) {
    next(); // Allow access
  } else {
    // Deny access
    res.status(403).render('closed', {
      day: getDayName(day),
      hour: hour
    });
  }
};

// Helper function to get day name
function getDayName(dayNumber) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dayNumber];
}

// Apply middleware to all routes except static files
app.use(checkWorkingHours);

// ===== ROUTES =====

// Home page
app.get('/', (req, res) => {
  res.render('index', {
    page: 'Home',
    title: 'Welcome to Our Company'
  });
});

// Our Services page
app.get('/services', (req, res) => {
  res.render('services', {
    page: 'Our Services',
    title: 'Our Services'
  });
});

// Contact Us page
app.get('/contact', (req, res) => {
  res.render('contact', {
    page: 'Contact Us',
    title: 'Contact Us'
  });
});

// 404 - Page Not Found
app.use((req, res) => {
  res.status(404).render('404', {
    page: 'Not Found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Working hours: Monday - Friday, 9:00 AM - 5:00 PM');
});
