// Initialization when page loads
document.addEventListener('DOMContentLoaded', () => {
    generateAndSetNewUnderwriterId();
    loadUnderwritersTable();
});

// Helper function to read from Local Storage
function getUnderwriters() {
    const list = localStorage.getItem('underwriters');
    return list ? JSON.parse(list) : [];
}

// Helper function to write to Local Storage
function saveUnderwriters(data) {
    localStorage.setItem('underwriters', JSON.stringify(data));
}

// Helper to show success/error message
function showMessage(msg, isError = false) {
    const msgDiv = document.getElementById('message');
    msgDiv.innerText = msg;
    msgDiv.className = 'toast-message'; // reset
    msgDiv.classList.add(isError ? 'toast-error' : 'toast-success');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        msgDiv.style.display = 'none';
        msgDiv.className = 'toast-message';
    }, 3000);
}

// Navigation functionality
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(sec => sec.classList.add('hidden'));

    // Show target
    document.getElementById(sectionId).classList.remove('hidden');

    // If opening register, regenerate ID just in case
    if (sectionId === 'section-register') {
        generateAndSetNewUnderwriterId();
    }
}

// Generates an auto-populated ID for the registration form
function generateAndSetNewUnderwriterId() {
    const uws = getUnderwriters();
    // Start with 1001, find highest and add 1
    let nextIdNum = 1001;
    if (uws.length > 0) {
        const ids = uws.map(u => parseInt(u.id.replace('UW', '')));
        nextIdNum = Math.max(...ids) + 1;
    }
    document.getElementById('reg-id').value = `UW${nextIdNum}`;
}

// 1. Register Underwriter Functionality
function registerUnderwriter(event) {
    event.preventDefault();

    const uws = getUnderwriters();
    const newId = document.getElementById('reg-id').value;
    const pwdInput = document.getElementById('reg-password').value;

    const newUnderwriter = {
        id: newId,
        name: document.getElementById('reg-name').value.trim(),
        dob: document.getElementById('reg-dob').value,
        joiningDate: document.getElementById('reg-joining').value,
        password: pwdInput
    };

    // Add to list and save
    uws.push(newUnderwriter);
    saveUnderwriters(uws);

    showMessage(`Success: Underwriter ${newId} registered.`);
    
    // Clear form except ID
    event.target.reset();
    generateAndSetNewUnderwriterId(); // prepare next ID
}

// 2. Search Underwriter by ID
function searchUnderwriter() {
    const queryId = document.getElementById('search-id').value.trim().toUpperCase();
    const uws = getUnderwriters();
    const found = uws.find(u => u.id === queryId);

    const resultBox = document.getElementById('search-result');
    if (found) {
        document.getElementById('res-name').innerText = found.name;
        document.getElementById('res-dob').innerText = found.dob;
        document.getElementById('res-joining').innerText = found.joiningDate;
        resultBox.classList.remove('hidden');
    } else {
        resultBox.classList.add('hidden');
        showMessage(`Error: Underwriter ID ${queryId} not found.`, true);
    }
}

// 3. Update Underwriter Password
function updatePassword(event) {
    event.preventDefault();
    const updId = document.getElementById('upd-id').value.trim().toUpperCase();
    const updPwd = document.getElementById('upd-new-pwd').value;
    
    const uws = getUnderwriters();
    const index = uws.findIndex(u => u.id === updId);

    if (index !== -1) {
        uws[index].password = updPwd;
        saveUnderwriters(uws);
        showMessage(`Success: Password updated for ${updId}.`);
        event.target.reset();
    } else {
        showMessage(`Error: Underwriter ID ${updId} not found.`, true);
    }
}

// 4. Delete Underwriter by ID
function deleteUnderwriter(event) {
    event.preventDefault();
    const delId = document.getElementById('del-id').value.trim().toUpperCase();

    const uws = getUnderwriters();
    const initialLength = uws.length;
    
    // Filter out the selected ID
    const filteredUws = uws.filter(u => u.id !== delId);

    if (filteredUws.length < initialLength) {
        saveUnderwriters(filteredUws);
        showMessage(`Success: Underwriter ${delId} deleted.`);
        event.target.reset();
    } else {
        showMessage(`Error: Underwriter ID ${delId} not found.`, true);
    }
}

// 5. View All Underwriters (Table)
function loadUnderwritersTable() {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = ''; // clear current rows
    
    const uws = getUnderwriters();

    if (uws.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No underwriters registered yet.</td></tr>';
        return;
    }

    uws.forEach(u => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${u.id}</td>
            <td>${u.name}</td>
            <td>${u.dob}</td>
            <td>${u.joiningDate}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Logout
function logout() {
    window.location.href = 'index.html';
}
