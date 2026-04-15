// Dashboard JavaScript

let data = {};

async function initDashboard() {
  data = await loadData();
  updateSummaryCards();
  displayRecentTransactions();
  renderCharts();
  checkAlerts();
}

function updateSummaryCards() {
  const books = data.books;
  const members = data.members;
  const transactions = data.transactions;

  const totalBooks = books.reduce((sum, book) => sum + book.quantity, 0);
  const availableBooks = books.reduce((sum, book) => sum + book.available, 0);
  const borrowedBooks = totalBooks - availableBooks;
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.status === 'active').length;
  const overdueBooks = transactions.filter(t => t.status === 'Overdue').length;

  document.getElementById('total-books').textContent = totalBooks;
  document.getElementById('available-books').textContent = availableBooks;
  document.getElementById('borrowed-books').textContent = borrowedBooks;
  document.getElementById('total-members').textContent = totalMembers;
  document.getElementById('active-members').textContent = activeMembers;
  document.getElementById('overdue-books').textContent = overdueBooks;
}

function displayRecentTransactions() {
  const recentTransactions = data.transactions.slice(-5).reverse();
  const tbody = document.querySelector('#recent-transactions tbody');
  tbody.innerHTML = '';

  recentTransactions.forEach(transaction => {
    const book = data.books.find(b => b.id === transaction.bookId);
    const member = data.members.find(m => m.id === transaction.memberId);

    const row = `
      <tr>
        <td>${member ? member.name : 'Unknown'}</td>
        <td>${book ? book.title : 'Unknown'}</td>
        <td>${formatDate(transaction.borrowDate)}</td>
        <td><span style="color: ${getStatusColor(transaction.status)}">${transaction.status}</span></td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function renderCharts() {
  // Book categories chart
  const categories = ['Fiction', 'Science', 'History', 'Romance', 'Biography'];
  const categoryCounts = categories.map(cat =>
    data.books.filter(book => book.category === cat).length
  );

  const ctx = document.getElementById('category-chart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: categories,
      datasets: [{
        label: 'Number of Books',
        data: categoryCounts,
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 205, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

  // Monthly circulation chart (mock data)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const circulationData = [65, 59, 80, 81, 56, 55];

  const ctx2 = document.getElementById('circulation-chart').getContext('2d');
  new Chart(ctx2, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Books Circulated',
        data: circulationData,
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }]
    },
    options: {
      responsive: true
    }
  });
}

function checkAlerts() {
  const alertsContainer = document.getElementById('alerts');
  alertsContainer.innerHTML = '';

  // Check for overdue books
  const overdueCount = data.transactions.filter(t => t.status === 'Overdue').length;
  if (overdueCount > 0) {
    alertsContainer.innerHTML += `
      <div class="alert alert-warning">
        <strong>Overdue Books:</strong> There are ${overdueCount} overdue books that need attention.
      </div>
    `;
  }

  // Check for low stock
  const lowStockBooks = data.books.filter(book => book.available < 2);
  if (lowStockBooks.length > 0) {
    alertsContainer.innerHTML += `
      <div class="alert alert-info">
        <strong>Low Stock Alert:</strong> ${lowStockBooks.length} books have low stock (less than 2 available).
      </div>
    `;
  }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    try {
      initDashboard();
    } catch(e) {
      console.error('Error initializing dashboard:', e);
    }
  }, 100);
});
