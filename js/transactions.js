// Transactions management JavaScript

let transactions = [];
let books = [];
let members = [];
let data = {};

async function initTransactions() {
  data = await loadData();
  transactions = data.transactions;
  books = data.books;
  members = data.members;
  displayTransactions();
  populateDropdowns();
}

function displayTransactions() {
  const tbody = document.querySelector('#transactions-table tbody');
  tbody.innerHTML = '';

  transactions.forEach(transaction => {
    const book = books.find(b => b.id === transaction.bookId);
    const member = members.find(m => m.id === transaction.memberId);

    const row = `
      <tr>
        <td>${member ? member.name : 'Unknown'}</td>
        <td>${book ? book.title : 'Unknown'}</td>
        <td>${formatDate(transaction.borrowDate)}</td>
        <td>${transaction.returnDate ? formatDate(transaction.returnDate) : 'Not returned'}</td>
        <td><span style="color: ${getStatusColor(transaction.status)}">${transaction.status}</span></td>
        <td class="table-actions">
          <button onclick="returnBook(${transaction.id})" ${transaction.status === 'Completed' ? 'disabled' : ''}>Return</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function populateDropdowns() {
  const bookSelect = document.getElementById('transaction-book');
  const memberSelect = document.getElementById('transaction-member');

  bookSelect.innerHTML = '<option value="">Select Book</option>';
  books.forEach(book => {
    if (book.available > 0) {
      bookSelect.innerHTML += `<option value="${book.id}">${book.title}</option>`;
    }
  });

  memberSelect.innerHTML = '<option value="">Select Member</option>';
  members.filter(m => m.status === 'active').forEach(member => {
    memberSelect.innerHTML += `<option value="${member.id}">${member.name}</option>`;
  });
}

function showIssueBookForm() {
  document.getElementById('transaction-form').reset();
  document.getElementById('transaction-id').value = '';
  document.getElementById('borrow-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('modal-title').textContent = 'Issue Book';
  document.getElementById('transaction-modal').style.display = 'block';
  populateDropdowns();
}

function issueBook() {
  const bookId = parseInt(document.getElementById('transaction-book').value);
  const memberId = parseInt(document.getElementById('transaction-member').value);
  const borrowDate = document.getElementById('borrow-date').value;

  if (!bookId || !memberId || !borrowDate) {
    alert('Please fill in all fields');
    return;
  }

  // Check if member already has this book
  const existingTransaction = transactions.find(t =>
    t.bookId === bookId && t.memberId === memberId && t.status === 'Active'
  );
  if (existingTransaction) {
    alert('This member already has this book borrowed');
    return;
  }

  const newId = Math.max(...transactions.map(t => t.id), 0) + 1;
  const returnDate = new Date(borrowDate);
  returnDate.setDate(returnDate.getDate() + 14); // 14 days loan period

  transactions.push({
    id: newId,
    bookId,
    memberId,
    borrowDate,
    returnDate: returnDate.toISOString().split('T')[0],
    status: 'Active'
  });

  // Update book availability
  const book = books.find(b => b.id === bookId);
  if (book) {
    book.available -= 1;
  }

  data.transactions = transactions;
  data.books = books;
  saveData(data);
  displayTransactions();
  closeModal();
}

function returnBook(id) {
  const transaction = transactions.find(t => t.id === id);
  if (transaction && transaction.status === 'Active') {
    transaction.status = 'Completed';
    transaction.returnDate = new Date().toISOString().split('T')[0];

    // Update book availability
    const book = books.find(b => b.id === transaction.bookId);
    if (book) {
      book.available += 1;
    }

    data.transactions = transactions;
    data.books = books;
    saveData(data);
    displayTransactions();
  }
}

function closeModal() {
  document.getElementById('transaction-modal').style.display = 'none';
}

function searchTransactions() {
  const query = document.getElementById('search-transactions').value.toLowerCase();
  const filteredTransactions = transactions.filter(transaction => {
    const book = books.find(b => b.id === transaction.bookId);
    const member = members.find(m => m.id === transaction.memberId);
    return (
      (member && member.name.toLowerCase().includes(query)) ||
      (book && book.title.toLowerCase().includes(query)) ||
      transaction.status.toLowerCase().includes(query)
    );
  });
  displayFilteredTransactions(filteredTransactions);
}

function displayFilteredTransactions(filteredTransactions) {
  const tbody = document.querySelector('#transactions-table tbody');
  tbody.innerHTML = '';

  filteredTransactions.forEach(transaction => {
    const book = books.find(b => b.id === transaction.bookId);
    const member = members.find(m => m.id === transaction.memberId);

    const row = `
      <tr>
        <td>${member ? member.name : 'Unknown'}</td>
        <td>${book ? book.title : 'Unknown'}</td>
        <td>${formatDate(transaction.borrowDate)}</td>
        <td>${transaction.returnDate ? formatDate(transaction.returnDate) : 'Not returned'}</td>
        <td><span style="color: ${getStatusColor(transaction.status)}">${transaction.status}</span></td>
        <td class="table-actions">
          <button onclick="returnBook(${transaction.id})" ${transaction.status === 'Completed' ? 'disabled' : ''}>Return</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('transaction-modal');
  if (modal && event.target == modal) {
    modal.style.display = 'none';
  }
}

// Initialize transactions page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    try {
      initTransactions();
    } catch(e) {
      console.error('Error initializing transactions:', e);
    }
  }, 100);
});
