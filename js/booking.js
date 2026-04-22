let currentMovie = null;
let selectedSeats = [];

function initBooking(movieId) {
    if (!isUserLoggedIn()) {
        openModal('auth-modal');
        return;
    }

    currentMovie = movies.find(m => m.id === movieId);
    selectedSeats = [];
    
    // Update Modal Info
    document.getElementById('booking-movie-title').textContent = currentMovie.title;
    document.getElementById('booking-movie-info').textContent = `${currentMovie.cinema} • ${currentMovie.time}`;
    
    renderSeats();
    updateBookingSummary();
    openModal('booking-modal');
}

function renderSeats() {
    const grid = document.getElementById('seats-grid');
    const soldSeats = JSON.parse(localStorage.getItem(`soldSeats_${currentMovie.id}`)) || [];
    
    grid.innerHTML = '';
    
    // Generate 48 seats (6 rows x 8 columns)
    for (let i = 0; i < 48; i++) {
        const seat = document.createElement('div');
        seat.classList.add('seat');
        
        if (soldSeats.includes(i)) {
            seat.classList.add('sold');
        } else {
            seat.onclick = () => toggleSeat(i, seat);
        }
        
        grid.appendChild(seat);
    }
}

function toggleSeat(index, element) {
    if (element.classList.contains('sold')) return;
    
    if (selectedSeats.includes(index)) {
        selectedSeats = selectedSeats.filter(s => s !== index);
        element.classList.remove('selected');
    } else {
        selectedSeats.push(index);
        element.classList.add('selected');
    }
    
    updateBookingSummary();
}

function updateBookingSummary() {
    const count = selectedSeats.length;
    const total = count * currentMovie.price;
    
    document.getElementById('selected-count').textContent = count;
    document.getElementById('total-price').textContent = total;
    
    const confirmBtn = document.getElementById('confirm-booking');
    confirmBtn.disabled = count === 0;
}

function confirmBooking() {
    const soldSeats = JSON.parse(localStorage.getItem(`soldSeats_${currentMovie.id}`)) || [];
    const updatedSold = [...soldSeats, ...selectedSeats];
    
    localStorage.setItem(`soldSeats_${currentMovie.id}`, JSON.stringify(updatedSold));
    
    generateTicket();
}

function generateTicket() {
    const ticketContainer = document.getElementById('ticket-container');
    const user = JSON.parse(localStorage.getItem('cineUser'));
    const total = selectedSeats.length * currentMovie.price;
    
    ticketContainer.innerHTML = `
        <div class="ticket" style="border-left: 10px solid var(--accent);">
            <div style="text-align: center; width: 100%;">
                <h2 style="color: #000; letter-spacing: 2px;">ADMIT ONE</h2>
                <p style="color: #666; font-size: 0.8rem; text-transform: uppercase;">Digital Ticket #CINE-${Math.floor(Math.random()*100000)}</p>
            </div>
            
            <div style="width: 100%; border-top: 2px dashed #ddd; border-bottom: 2px dashed #ddd; padding: 20px 0; margin: 10px 0;">
                <h3 style="color: #000; margin-bottom: 5px;">${currentMovie.title}</h3>
                <p style="color: #444; font-size: 0.9rem;">${currentMovie.cinema} | ${currentMovie.time}</p>
                <div style="display: flex; justify-content: space-between; margin-top: 15px;">
                    <div>
                        <p style="color: #999; font-size: 0.7rem; text-transform: uppercase;">Seats</p>
                        <p style="color: #000; font-weight: 700;">${selectedSeats.map(s => `R${Math.floor(s/8)+1}-S${(s%8)+1}`).join(', ')}</p>
                    </div>
                    <div style="text-align: right;">
                        <p style="color: #999; font-size: 0.7rem; text-transform: uppercase;">Total Price</p>
                        <p style="color: var(--accent-hover); font-weight: 800; font-size: 1.2rem;">$${total}</p>
                    </div>
                </div>
            </div>

            <div style="text-align: center;">
                <p style="color: #999; font-size: 0.7rem; text-transform: uppercase; margin-bottom: 10px;">Scan at Entry</p>
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CINE-${currentMovie.id}-${selectedSeats.join('-')}" alt="QR Code" class="qr-code">
            </div>

            <p style="color: #999; font-size: 0.7rem; text-align: center;">Holder: ${user.name}</p>
            
            <button class="auth-btn" onclick="location.reload()" style="width: 100%; margin-top: 10px;">Back to Home</button>
        </div>
    `;
    
    closeModal('booking-modal');
    openModal('ticket-modal');
}
