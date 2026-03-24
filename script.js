// Switch between Admin and Underwriter login tabs
function switchTab(tabRole) {
    const adminForm = document.getElementById('form-admin');
    const uwForm = document.getElementById('form-underwriter');
    const btnAdmin = document.getElementById('tab-admin');
    const btnUw = document.getElementById('tab-underwriter');

    // Hide error messages
    document.getElementById('admin-error').innerText = '';
    document.getElementById('uw-error').innerText = '';

    if (tabRole === 'admin') {
        adminForm.classList.remove('hidden');
        uwForm.classList.add('hidden');
        btnAdmin.classList.add('active');
        btnUw.classList.remove('active');
    } else {
        adminForm.classList.add('hidden');
        uwForm.classList.remove('hidden');
        btnAdmin.classList.remove('active');
        btnUw.classList.add('active');
    }
}

// Handle Admin Login
function handleAdminLogin(event) {
    event.preventDefault(); // Prevent page reload

    const id = document.getElementById('admin-id').value;
    const password = document.getElementById('admin-password').value;
    const errorDiv = document.getElementById('admin-error');

    // Default static credentials for Admin Super User
    if (id === 'admin' && password === 'admin123') {
        window.location.href = 'admin.html';
    } else {
        errorDiv.innerText = 'Invalid Admin credentials. Try admin / admin123';
    }
}

// Handle Underwriter Login
function handleUnderwriterLogin(event) {
    event.preventDefault(); // Prevent page reload

    const id = document.getElementById('uw-id').value.trim();
    const password = document.getElementById('uw-password').value;
    const errorDiv = document.getElementById('uw-error');

    // Fetch existing underwriters from local storage
    const underwritersJSON = localStorage.getItem('underwriters');
    let underwriters = [];

    if (underwritersJSON) {
        underwriters = JSON.parse(underwritersJSON);
    }

    // Check if the user exists and the password matches
    const foundUser = underwriters.find(u => u.id === id && u.password === password);

    if (foundUser) {
        // Save current logged-in underwriter ID to use in the User Portal
        localStorage.setItem('currentUser', id);
        window.location.href = 'user.html';
    } else {
        errorDiv.innerText = 'Invalid Underwriter credentials. Please check with your Admin.';
    }
}
