// Global Modal Helpers
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside content
window.onclick = function(event) {
    if (event.target.classList.contains('modal-overlay')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Initial state check
document.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
});

// User session management helper
function checkUserSession() {
    const user = JSON.parse(localStorage.getItem('cineUser'));
    const authSection = document.getElementById('auth-section');
    
    if (user && authSection) {
        authSection.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px;">
                <span style="color: var(--text-secondary); font-size: 0.9rem;">Hello, ${user.name}</span>
                <button class="auth-btn" onclick="handleLogout()" style="background: rgba(255,255,255,0.1); color: white; padding: 5px 15px; font-size: 0.8rem;">Logout</button>
            </div>
        `;
    }
}

function handleLogout() {
    localStorage.removeItem('cineUser');
    window.location.href = '/login/';
}

function isUserLoggedIn() {
    return localStorage.getItem('cineUser') !== null;
}
