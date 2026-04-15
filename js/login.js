// Login JavaScript

function handleLogin(event) {
  event.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorMessage = document.getElementById('error-message');

  // Validate form fields
  if (!username || !password) {
    errorMessage.textContent = 'Please fill in all fields';
    errorMessage.style.display = 'block';
    return;
  }

  // Any username/password combination is acceptable
  // Store user session in localStorage
  try {
    const user = {
      username: username,
      loginTime: new Date().toISOString()
    };
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');

    // Redirect to dashboard after successful login
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 500);
  } catch (error) {
    errorMessage.textContent = 'An error occurred. Please try again.';
    errorMessage.style.display = 'block';
    console.error('Login error:', error);
  }
}

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', function() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  if (isLoggedIn === 'true') {
    // User is already logged in, redirect to dashboard
    window.location.href = 'dashboard.html';
  }
});

// Add Enter key support
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('login-form');
  const username = document.getElementById('username');
  const password = document.getElementById('password');

  if (username && password) {
    username.addEventListener('keypress', function(event) {
      if (event.key === 'Enter') {
        password.focus();
      }
    });

    password.addEventListener('keypress', function(event) {
      if (event.key === 'Enter') {
        form.dispatchEvent(new Event('submit'));
      }
    });
  }
});