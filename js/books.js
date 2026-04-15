// Books management JavaScript

let books = [];
let data = {};

async function initBooks() {
  data = await loadData();
  books = data.books;
  displayBooks();
  populateCategories();
}

function displayBooks() {
  const tbody = document.querySelector('#books-table tbody');
  tbody.innerHTML = '';

  books.forEach(book => {
    const row = `
      <tr>
        <td><img src="${book.image || ''}" width="60"></td>
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.category}</td>
        <td>${book.isbn}</td>
        <td>${book.quantity}</td>
        <td>${book.available}</td>
        <td class="table-actions">
          <button onclick="editBook(${book.id})">Edit</button>
          <button class="btn-danger" onclick="deleteBook(${book.id})">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function populateCategories() {
  const categories = [...new Set(books.map(book => book.category))];
  const categorySelect = document.getElementById('book-category');
  categorySelect.innerHTML = '<option value="">Select Category</option>';
  categories.forEach(category => {
    categorySelect.innerHTML += `<option value="${category}">${category}</option>`;
  });
}

function showAddBookForm() {
  document.getElementById('book-form').reset();
  document.getElementById('book-id').value = '';
  document.getElementById('modal-title').textContent = 'Add New Book';
  document.getElementById('book-modal').style.display = 'block';
}

function editBook(id) {
  const book = books.find(b => b.id === id);
  if (book) {
    document.getElementById('book-id').value = book.id;
    document.getElementById('book-title').value = book.title;
    document.getElementById('book-author').value = book.author;
    document.getElementById('book-category').value = book.category;
    document.getElementById('book-isbn').value = book.isbn;
    document.getElementById('book-quantity').value = book.quantity;
    document.getElementById('modal-title').textContent = 'Edit Book';
    document.getElementById('book-modal').style.display = 'block';
  }
}

function saveBook() {
  const id = document.getElementById('book-id').value;
  const title = document.getElementById('book-title').value;
  const author = document.getElementById('book-author').value;
  const category = document.getElementById('book-category').value;
  const isbn = document.getElementById('book-isbn').value;
  const quantity = parseInt(document.getElementById('book-quantity').value);

  if (!title || !author || !category || !isbn || !quantity) {
    alert('Please fill in all fields');
    return;
  }

  if (id) {
    const bookIndex = books.findIndex(b => b.id === parseInt(id));
    if (bookIndex !== -1) {
      books[bookIndex] = {
        ...books[bookIndex],
        title,
        author,
        category,
        isbn,
        quantity
      };
    }
  } else {
    const newId = Math.max(...books.map(b => b.id), 0) + 1;

    // 🔥 ADD IMAGE HERE
    books.push({
      id: newId,
      title,
      author,
      category,
      isbn,
      quantity,
      available: quantity,
      image: "https://limastorage12345.blob.core.windows.net/books/book1.jpg"
    });
  }

  data.books = books;
  saveData(data);
  displayBooks();
  populateCategories();
  closeModal();
}

function deleteBook(id) {
  if (confirm('Are you sure you want to delete this book?')) {
    books = books.filter(b => b.id !== id);
    data.books = books;
    saveData(data);
    displayBooks();
    populateCategories();
  }
}

function closeModal() {
  document.getElementById('book-modal').style.display = 'none';
}

function searchBooks() {
  const query = document.getElementById('search-books').value.toLowerCase();
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query) ||
    book.category.toLowerCase().includes(query) ||
    book.isbn.includes(query)
  );
  displayFilteredBooks(filteredBooks);
}

function displayFilteredBooks(filteredBooks) {
  const tbody = document.querySelector('#books-table tbody');
  tbody.innerHTML = '';

  filteredBooks.forEach(book => {
    const row = `
      <tr>
        <td><img src="${book.image || ''}" width="60"></td>
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.category}</td>
        <td>${book.isbn}</td>
        <td>${book.quantity}</td>
        <td>${book.available}</td>
        <td class="table-actions">
          <button onclick="editBook(${book.id})">Edit</button>
          <button class="btn-danger" onclick="deleteBook(${book.id})">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('book-modal');
  if (modal && event.target == modal) {
    modal.style.display = 'none';
  }
}

// Initialize books page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    try {
      initBooks();
    } catch(e) {
      console.error('Error initializing books:', e);
    }
  }, 100);
});
