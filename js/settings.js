// Settings JavaScript

function saveLibrarySettings() {
  const name = document.getElementById('library-name').value;
  const address = document.getElementById('library-address').value;
  const phone = document.getElementById('library-phone').value;
  const email = document.getElementById('library-email').value;

  // In a real app, save to server or localStorage
  localStorage.setItem('librarySettings', JSON.stringify({ name, address, phone, email }));

  alert('Library settings saved successfully!');
}

function saveLoanSettings() {
  const loanPeriod = document.getElementById('loan-period').value;
  const maxBooks = document.getElementById('max-books').value;
  const fineRate = document.getElementById('fine-rate').value;

  // In a real app, save to server or localStorage
  localStorage.setItem('loanSettings', JSON.stringify({ loanPeriod, maxBooks, fineRate }));

  alert('Loan settings saved successfully!');
}

function saveNotificationSettings() {
  const overdueNotifications = document.getElementById('overdue-notifications').checked;
  const lowStockNotifications = document.getElementById('low-stock-notifications').checked;
  const returnReminders = document.getElementById('return-reminders').checked;

  // In a real app, save to server or localStorage
  localStorage.setItem('notificationSettings', JSON.stringify({ overdueNotifications, lowStockNotifications, returnReminders }));

  alert('Notification settings saved successfully!');
}

function backupData() {
  // In a real app, this would download the data
  const data = {
    books: JSON.parse(localStorage.getItem('books') || '[]'),
    members: JSON.parse(localStorage.getItem('members') || '[]'),
    transactions: JSON.parse(localStorage.getItem('transactions') || '[]')
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'library_backup.json';
  a.click();
  URL.revokeObjectURL(url);

  alert('Data backup downloaded successfully!');
}

function restoreData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = function(e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const data = JSON.parse(e.target.result);
        localStorage.setItem('books', JSON.stringify(data.books || []));
        localStorage.setItem('members', JSON.stringify(data.members || []));
        localStorage.setItem('transactions', JSON.stringify(data.transactions || []));
        alert('Data restored successfully! Please refresh the page.');
      } catch (error) {
        alert('Error restoring data: Invalid file format');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function clearAllData() {
  if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
    localStorage.clear();
    alert('All data cleared successfully! Please refresh the page.');
  }
}

// Load settings on page load
document.addEventListener('DOMContentLoaded', function() {
  const librarySettings = JSON.parse(localStorage.getItem('librarySettings') || '{}');
  if (librarySettings.name) document.getElementById('library-name').value = librarySettings.name;
  if (librarySettings.address) document.getElementById('library-address').value = librarySettings.address;
  if (librarySettings.phone) document.getElementById('library-phone').value = librarySettings.phone;
  if (librarySettings.email) document.getElementById('library-email').value = librarySettings.email;

  const loanSettings = JSON.parse(localStorage.getItem('loanSettings') || '{}');
  if (loanSettings.loanPeriod) document.getElementById('loan-period').value = loanSettings.loanPeriod;
  if (loanSettings.maxBooks) document.getElementById('max-books').value = loanSettings.maxBooks;
  if (loanSettings.fineRate) document.getElementById('fine-rate').value = loanSettings.fineRate;

  const notificationSettings = JSON.parse(localStorage.getItem('notificationSettings') || '{}');
  if (notificationSettings.overdueNotifications !== undefined) document.getElementById('overdue-notifications').checked = notificationSettings.overdueNotifications;
  if (notificationSettings.lowStockNotifications !== undefined) document.getElementById('low-stock-notifications').checked = notificationSettings.lowStockNotifications;
  if (notificationSettings.returnReminders !== undefined) document.getElementById('return-reminders').checked = notificationSettings.returnReminders;
});