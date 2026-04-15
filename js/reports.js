// Reports JavaScript

let data = {};

async function initReports() {
  data = await loadData();
  generateReports();
  renderMonthlyStatsChart();
}

function generateReports() {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // Books issued this month
  const booksIssuedThisMonth = data.transactions.filter(t => {
    const borrowDate = new Date(t.borrowDate);
    return borrowDate.getMonth() === currentMonth && borrowDate.getFullYear() === currentYear;
  }).length;

  // Books returned this month
  const booksReturnedThisMonth = data.transactions.filter(t => {
    if (!t.returnDate) return false;
    const returnDate = new Date(t.returnDate);
    return returnDate.getMonth() === currentMonth && returnDate.getFullYear() === currentYear && t.status === 'Completed';
  }).length;

  // Overdue books
  const overdueBooks = data.transactions.filter(t => t.status === 'Overdue').length;

  // Active members
  const activeMembers = data.members.filter(m => m.status === 'active').length;

  document.getElementById('books-issued-month').textContent = booksIssuedThisMonth;
  document.getElementById('books-returned-month').textContent = booksReturnedThisMonth;
  document.getElementById('overdue-books-report').textContent = overdueBooks;
  document.getElementById('active-members-report').textContent = activeMembers;

  // Issued books report
  generateIssuedBooksReport();

  // Overdue books report
  generateOverdueBooksReport();

  // Member activity report
  generateMemberActivityReport();
}

function generateIssuedBooksReport() {
  const bookIssueCounts = {};

  data.transactions.forEach(transaction => {
    const bookId = transaction.bookId;
    bookIssueCounts[bookId] = (bookIssueCounts[bookId] || 0) + 1;
  });

  const sortedBooks = Object.entries(bookIssueCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10); // Top 10

  const tbody = document.querySelector('#issued-books-report tbody');
  tbody.innerHTML = '';

  sortedBooks.forEach(([bookId, count]) => {
    const book = data.books.find(b => b.id === parseInt(bookId));
    if (book) {
      const row = `
        <tr>
          <td>${book.title}</td>
          <td>${book.author}</td>
          <td>${count}</td>
        </tr>
      `;
      tbody.innerHTML += row;
    }
  });
}

function generateOverdueBooksReport() {
  const overdueTransactions = data.transactions.filter(t => t.status === 'Overdue');

  const tbody = document.querySelector('#overdue-books-report tbody');
  tbody.innerHTML = '';

  overdueTransactions.forEach(transaction => {
    const book = data.books.find(b => b.id === transaction.bookId);
    const member = data.members.find(m => m.id === transaction.memberId);
    const dueDate = new Date(transaction.returnDate);
    const today = new Date();
    const daysOverdue = Math.floor((today - dueDate) / (1000 * 60 * 60 * 24));

    const row = `
      <tr>
        <td>${book ? book.title : 'Unknown'}</td>
        <td>${member ? member.name : 'Unknown'}</td>
        <td>${formatDate(transaction.returnDate)}</td>
        <td>${daysOverdue}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function generateMemberActivityReport() {
  const memberActivity = {};

  data.members.forEach(member => {
    memberActivity[member.id] = {
      name: member.name,
      borrowed: 0,
      returned: 0,
      current: 0
    };
  });

  data.transactions.forEach(transaction => {
    const memberId = transaction.memberId;
    if (memberActivity[memberId]) {
      memberActivity[memberId].borrowed += 1;
      if (transaction.status === 'Completed') {
        memberActivity[memberId].returned += 1;
      } else if (transaction.status === 'Active') {
        memberActivity[memberId].current += 1;
      }
    }
  });

  const tbody = document.querySelector('#member-activity-report tbody');
  tbody.innerHTML = '';

  Object.values(memberActivity).forEach(activity => {
    const row = `
      <tr>
        <td>${activity.name}</td>
        <td>${activity.borrowed}</td>
        <td>${activity.returned}</td>
        <td>${activity.current}</td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function renderMonthlyStatsChart() {
  // Mock monthly data - in a real app, this would be calculated from actual data
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const issuedData = [12, 19, 15, 25, 22, 30, 28, 35, 32, 29, 24, 18];
  const returnedData = [10, 17, 13, 22, 20, 28, 26, 32, 30, 27, 22, 16];

  const ctx = document.getElementById('monthly-stats-chart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{
        label: 'Books Issued',
        data: issuedData,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }, {
        label: 'Books Returned',
        data: returnedData,
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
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
}

// Initialize reports page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    try {
      initReports();
    } catch(e) {
      console.error('Error initializing reports:', e);
    }
  }, 100);
});