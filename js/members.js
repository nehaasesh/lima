// Members management JavaScript

let members = [];
let data = {};

async function initMembers() {
  data = await loadData();
  members = data.members;
  displayMembers();
}

function displayMembers() {
  const tbody = document.querySelector('#members-table tbody');
  tbody.innerHTML = '';

  members.forEach(member => {
    const row = `
      <tr>
        <td>${member.name}</td>
        <td>${member.email}</td>
        <td>${member.phone}</td>
        <td><span style="color: ${member.status === 'active' ? 'green' : 'red'}">${member.status}</span></td>
        <td>${formatDate(member.joinDate)}</td>
        <td class="table-actions">
          <button onclick="editMember(${member.id})">Edit</button>
          <button class="btn-danger" onclick="deleteMember(${member.id})">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function showAddMemberForm() {
  document.getElementById('member-form').reset();
  document.getElementById('member-id').value = '';
  document.getElementById('modal-title').textContent = 'Add New Member';
  document.getElementById('member-modal').style.display = 'block';
}

function editMember(id) {
  const member = members.find(m => m.id === id);
  if (member) {
    document.getElementById('member-id').value = member.id;
    document.getElementById('member-name').value = member.name;
    document.getElementById('member-email').value = member.email;
    document.getElementById('member-phone').value = member.phone;
    document.getElementById('member-status').value = member.status;
    document.getElementById('modal-title').textContent = 'Edit Member';
    document.getElementById('member-modal').style.display = 'block';
  }
}

function saveMember() {
  const id = document.getElementById('member-id').value;
  const name = document.getElementById('member-name').value;
  const email = document.getElementById('member-email').value;
  const phone = document.getElementById('member-phone').value;
  const status = document.getElementById('member-status').value;

  if (!name || !email || !phone) {
    alert('Please fill in all fields');
    return;
  }

  if (id) {
    // Edit existing member
    const memberIndex = members.findIndex(m => m.id === parseInt(id));
    if (memberIndex !== -1) {
      members[memberIndex] = { ...members[memberIndex], name, email, phone, status };
    }
  } else {
    // Add new member
    const newId = Math.max(...members.map(m => m.id), 0) + 1;
    members.push({
      id: newId,
      name,
      email,
      phone,
      status,
      joinDate: new Date().toISOString().split('T')[0]
    });
  }

  data.members = members;
  saveData(data);
  displayMembers();
  closeModal();
}

function deleteMember(id) {
  if (confirm('Are you sure you want to delete this member?')) {
    members = members.filter(m => m.id !== id);
    data.members = members;
    saveData(data);
    displayMembers();
  }
}

function closeModal() {
  document.getElementById('member-modal').style.display = 'none';
}

function searchMembers() {
  const query = document.getElementById('search-members').value.toLowerCase();
  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(query) ||
    member.email.toLowerCase().includes(query) ||
    member.phone.includes(query)
  );
  displayFilteredMembers(filteredMembers);
}

function displayFilteredMembers(filteredMembers) {
  const tbody = document.querySelector('#members-table tbody');
  tbody.innerHTML = '';

  filteredMembers.forEach(member => {
    const row = `
      <tr>
        <td>${member.name}</td>
        <td>${member.email}</td>
        <td>${member.phone}</td>
        <td><span style="color: ${member.status === 'active' ? 'green' : 'red'}">${member.status}</span></td>
        <td>${formatDate(member.joinDate)}</td>
        <td class="table-actions">
          <button onclick="editMember(${member.id})">Edit</button>
          <button class="btn-danger" onclick="deleteMember(${member.id})">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('member-modal');
  if (modal && event.target == modal) {
    modal.style.display = 'none';
  }
}

// Initialize members page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    try {
      initMembers();
    } catch(e) {
      console.error('Error initializing members:', e);
    }
  }, 100);
});
