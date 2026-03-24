// Initialization when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Get logged-in underwriter ID from localStorage
    const currentUw = localStorage.getItem('currentUser');
    
    if (!currentUw) {
        // Not logged in, redirect to login
        window.location.href = 'index.html';
        return;
    }

    // Set welcome message and auto-populate Underwriter ID field
    document.getElementById('current-user').innerText = currentUw;
    document.getElementById('pol-uw-id').value = currentUw;

    // Load table data
    loadPoliciesTable();
});

// Helper function to read from Local Storage
function getPolicies() {
    const list = localStorage.getItem('policies');
    return list ? JSON.parse(list) : [];
}

// Helper function to write to Local Storage
function savePolicies(data) {
    localStorage.setItem('policies', JSON.stringify(data));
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
}

// Create New Policy Functionality
function createPolicy(event) {
    event.preventDefault();

    const policies = getPolicies();
    
    // Gather form data
    const newPolicy = {
        vehicleNo: document.getElementById('pol-veh-no').value.trim().toUpperCase(),
        vehicleType: document.getElementById('pol-veh-type').value,
        customerName: document.getElementById('pol-cust-name').value.trim(),
        engineNo: document.getElementById('pol-engine-no').value,
        chassisNo: document.getElementById('pol-chassis-no').value,
        phoneNo: document.getElementById('pol-phone').value,
        premiumAmount: document.getElementById('pol-premium').value,
        insuranceType: document.getElementById('pol-type').value,
        fromDate: document.getElementById('pol-from').value,
        toDate: document.getElementById('pol-to').value,
        underwriterId: document.getElementById('pol-uw-id').value
    };

    // Add to list and save
    policies.push(newPolicy);
    savePolicies(policies);

    showMessage(`Success: Policy for ${newPolicy.vehicleNo} created.`);
    
    // Clear form except Underwriter ID
    event.target.reset();
    document.getElementById('pol-uw-id').value = localStorage.getItem('currentUser');
}

// View All Policies (Table)
function loadPoliciesTable() {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = ''; // clear current rows
    
    const policies = getPolicies();

    if (policies.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No policies created yet.</td></tr>';
        return;
    }

    policies.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${p.vehicleNo}</td>
            <td>${p.customerName}</td>
            <td>${p.insuranceType} (${p.vehicleType})</td>
            <td>₹${p.premiumAmount}</td>
            <td>${p.toDate}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Logout
function logout() {
    localStorage.removeItem('currentUser'); // Clear session
    window.location.href = 'index.html';
}
