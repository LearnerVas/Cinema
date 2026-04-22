let currentMovieData = null;
let selectedSeats = [];

function initBooking(movieId, title, price, cinema, time) {
    if (!isUserLoggedIn()) {
        openModal('auth-modal');
        return;
    }

    currentMovieData = { id: movieId, title, price: parseFloat(price), cinema, time };
    selectedSeats = [];
    
    document.getElementById('booking-movie-title').textContent = title;
    document.getElementById('booking-movie-info').textContent = `${cinema} • ${time}`;
    
    renderSeats();
    updateBookingSummary();
    openModal('booking-modal');
}

function renderSeats() {
    const grid = document.getElementById('seats-grid');
    const soldSeats = JSON.parse(localStorage.getItem(`soldSeats_${currentMovieData.id}`)) || [];
    grid.innerHTML = '';
    
    for (let i = 0; i < 48; i++) {
        const seat = document.createElement('div');
        seat.classList.add('seat');
        if (soldSeats.includes(i)) seat.classList.add('sold');
        else seat.onclick = () => toggleSeat(i, seat);
        grid.appendChild(seat);
    }
}

function toggleSeat(index, element) {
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
    const total = count * currentMovieData.price;
    document.getElementById('selected-count').textContent = count;
    document.getElementById('total-price').textContent = total.toFixed(2);
    document.getElementById('confirm-booking').disabled = count === 0;
}

async function confirmBooking() {
    const user = JSON.parse(localStorage.getItem('cineUser'));
    const ticketId = 'CINE-' + Math.floor(Math.random()*100000);
    const seatsFormatted = selectedSeats.map(s => `R${Math.floor(s/8)+1}-S${(s%8)+1}`);
    const total = (selectedSeats.length * currentMovieData.price).toFixed(2);

    const ticketData = {
        id: ticketId,
        movieTitle: currentMovieData.title,
        userName: user.name,
        cinema: currentMovieData.cinema,
        time: currentMovieData.time,
        seats: seatsFormatted,
        total: total
    };

    // 1. Save to LocalStorage (User Experience)
    const myTickets = JSON.parse(localStorage.getItem('my_tickets')) || [];
    myTickets.push(ticketData);
    localStorage.setItem('my_tickets', JSON.stringify(myTickets));

    // 2. Save to Backend (Admin Visibility)
    try {
        const response = await fetch('/save-ticket/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ticketData)
        });
        const result = await response.json();
        if (result.status === 'success') {
            console.log('Ticket saved to admin panel');
        }
    } catch (err) {
        console.error('Failed to sync with admin panel', err);
    }

    // 3. Mark seats as sold
    const soldSeats = JSON.parse(localStorage.getItem(`soldSeats_${currentMovieData.id}`)) || [];
    localStorage.setItem(`soldSeats_${currentMovieData.id}`, JSON.stringify([...soldSeats, ...selectedSeats]));
    
    generateTicket(ticketData);
}

function generateTicket(ticket) {
    const ticketContainer = document.getElementById('ticket-container');
    
    ticketContainer.innerHTML = `
        <div class="premium-ticket">
            <div class="ticket-header">
                <div class="ticket-logo">CINERESERVE</div>
                <div class="ticket-type">VIP ADMISSION</div>
            </div>
            
            <div class="ticket-body">
                <div class="ticket-main">
                    <h2 class="ticket-movie-title">${ticket.movieTitle}</h2>
                    <p class="ticket-venue">${ticket.cinema} | ${ticket.time}</p>
                    
                    <div class="ticket-details">
                        <div class="detail-group">
                            <label>SEATS</label>
                            <span>${ticket.seats.join(', ')}</span>
                        </div>
                        <div class="detail-group" style="text-align: right;">
                            <label>HOLDER</label>
                            <span>${ticket.userName}</span>
                        </div>
                    </div>
                </div>
                
                <div class="ticket-sidebar">
                    <div class="qr-wrapper">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${ticket.id}&bgcolor=ffffff" alt="QR Code">
                    </div>
                    <div class="price-tag">$${ticket.total}</div>
                </div>
            </div>
            
            <div class="ticket-footer">
                <div class="barcode"></div>
                <div class="ticket-id">${ticket.id}</div>
            </div>
            
            <button class="auth-btn" onclick="location.reload()" style="width: 100%; margin-top: 20px; background: #000; color: #fff;">Close & Finish</button>
        </div>
    `;
    
    closeModal('booking-modal');
    openModal('ticket-modal');
}
