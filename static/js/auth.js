function handleAuth(event) {
    event.preventDefault();
    
    // Simulate auth check for the header sign-in (legacy support)
    const emailInput = event.target.querySelector('input[type="email"]');
    const email = emailInput ? emailInput.value : "user@example.com";
    const name = email.split('@')[0];
    
    const userData = {
        name: name.charAt(0).toUpperCase() + name.slice(1),
        email: email,
        id: Date.now()
    };
    
    localStorage.setItem('cineUser', JSON.stringify(userData));
    
    // UI Feedback
    const btn = event.target.querySelector('button');
    if (btn) {
        btn.innerHTML = 'Signing In...';
        btn.disabled = true;
    }
    
    setTimeout(() => {
        closeModal('auth-modal');
        window.location.reload();
    }, 1000);
}
