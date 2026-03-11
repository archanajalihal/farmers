document.addEventListener('DOMContentLoaded', () => {
    const roleChips = document.querySelectorAll('.role-chip');
    const passwordGroup = document.getElementById('passwordGroup');
    const loginForm = document.getElementById('loginForm');
    let selectedRole = 'farmer';

    // Role Selection Logic
    roleChips.forEach(chip => {
        chip.addEventListener('click', () => {
            roleChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            selectedRole = chip.dataset.role;

            // Show password only for admin
            if (selectedRole === 'admin') {
                passwordGroup.style.display = 'block';
            } else {
                passwordGroup.style.display = 'none';
            }
        });
    });

    // Login Submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const user = {
            username: username,
            role: selectedRole,
            name: selectedRole === 'admin' ? 'FPO Manager' : 'Farmer ' + username
        };

        // Update current user in data manager
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));

        // Redirect based on role
        if (selectedRole === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'farmer.html';
        }
    });

    // Check if already logged in
    const currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER));
    if (currentUser) {
        // Option to auto-redirect if needed
        // window.location.href = currentUser.role === 'admin' ? 'admin.html' : 'farmer.html';
    }
});
