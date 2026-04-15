// Main JavaScript file for common functionality

// Load data from localStorage or db.json
async function loadData() {
  // Check if we have data in localStorage first
  const localData = localStorage.getItem('libraryData');
  if (localData) {
    try {
      return JSON.parse(localData);
    } catch (e) {
      console.error('Error parsing localStorage data:', e);
    }
  }

  // Otherwise, load from db.json
  try {
    const response = await fetch('data/db.json');
    if (!response.ok) {
      throw new Error(`Failed to load data: ${response.status}`);
    }
    const data = await response.json();
    // Save to localStorage for future use
    localStorage.setItem('libraryData', JSON.stringify(data));
    return data;
  } catch (error) {
    console.error('Error loading data:', error);
    // Return empty structure with demo data
    return {
      books: [],
      members: [],
      transactions: []
    };
  }
}

// Save data to localStorage
function saveData(data) {
  localStorage.setItem('libraryData', JSON.stringify(data));
  console.log('Data saved to localStorage');
}

// Sidebar navigation
function initSidebar() {
  const navLinks = document.querySelectorAll('.sidebar nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      // Only prevent default for hash links
      if (href.startsWith('#')) {
        e.preventDefault();
      }
      // Direct links will navigate normally
    });
  });
}

// Load page content
function loadPage(page) {
  window.location.href = `${page}.html`;
}

// Global search function
async function globalSearch() {
  const query = document.getElementById('global-search').value.toLowerCase();
  if (!query) return;

  const data = await loadData();
  const results = [];

  // Search books
  data.books.forEach(book => {
    if (book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.isbn.includes(query)) {
      results.push({ type: 'Book', item: book, link: 'books.html' });
    }
  });

  // Search members
  data.members.forEach(member => {
    if (member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query) ||
        member.phone.includes(query)) {
      results.push({ type: 'Member', item: member, link: 'members.html' });
    }
  });

  // Display results (simple alert for now)
  if (results.length > 0) {
    let message = `Found ${results.length} results:\n\n`;
    results.forEach(result => {
      if (result.type === 'Book') {
        message += `Book: ${result.item.title} by ${result.item.author}\n`;
      } else if (result.type === 'Member') {
        message += `Member: ${result.item.name} (${result.item.email})\n`;
      }
    });
    alert(message);
  } else {
    alert('No results found');
  }
}

// Utility functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString();
}

function getStatusColor(status) {
  switch (status.toLowerCase()) {
    case 'active':
    case 'completed':
      return 'green';
    case 'overdue':
      return 'red';
    case 'pending':
      return 'orange';
    default:
      return 'gray';
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  checkLoginStatus();
  initSidebar();
  displayUserGreeting();
});

// Check if user is logged in
function checkLoginStatus() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const currentPage = window.location.pathname;

  // If not logged in and not on login page, redirect to login
  if (isLoggedIn !== 'true' && !currentPage.includes('login.html')) {
    window.location.href = 'login.html';
  }
}

// Display user greeting
function displayUserGreeting() {
  const currentUser = localStorage.getItem('currentUser');
  const userGreeting = document.getElementById('user-greeting');

  if (userGreeting && currentUser) {
    try {
      const user = JSON.parse(currentUser);
      userGreeting.textContent = `Welcome, ${user.username}!`;
    } catch (e) {
      console.error('Error parsing user data:', e);
    }
  }
}

// Logout function
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'login.html';
  }
}
