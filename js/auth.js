function handleAuth(event) {
    event.preventDefault();
    
    // Simulate auth check
    const email = event.target.querySelector('input[type="email"]').value;
    const name = email.split('@')[0];
    
    const userData = {
        name: name.charAt(0).toUpperCase() + name.slice(1),
        email: email,
        id: Date.now()
    };
    
    localStorage.setItem('cineUser', JSON.stringify(userData));
    
    // UI Feedback
    const btn = event.target.querySelector('button');
    btn.innerHTML = 'Signing In...';
    btn.disabled = true;
    
    setTimeout(() => {
        closeModal('auth-modal');
        window.location.reload();
    }, 1000);
}

// Check if user is logged in before booking
function isUserLoggedIn() {
    return localStorage.getItem('cineUser') !== null;
}
