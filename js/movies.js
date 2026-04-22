const movies = [
    {
        id: 1,
        title: "Neon Horizon",
        genre: "Sci-Fi / Action",
        price: 15,
        rating: "8.9",
        poster: "assets/img/neon_horizon.png",
        time: "8:30 PM",
        cinema: "Cinema 1"
    },
    {
        id: 2,
        title: "The Silent Void",
        genre: "Thriller / Horror",
        price: 12,
        rating: "7.5",
        poster: "assets/img/silent_void.png",
        time: "9:00 PM",
        cinema: "Cinema 4"
    },
    {
        id: 3,
        title: "Emerald City",
        genre: "Fantasy / Adventure",
        price: 14,
        rating: "9.2",
        poster: "assets/img/emerald_city.png",
        time: "7:45 PM",
        cinema: "Cinema 2"
    },
    {
        id: 4,
        title: "Midnight Drift",
        genre: "Crime / Drama",
        price: 13,
        rating: "8.1",
        poster: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=2070&auto=format&fit=crop",
        time: "10:30 PM",
        cinema: "Cinema 6"
    },
    {
        id: 5,
        title: "Urban Echoes",
        genre: "Documentary",
        price: 10,
        rating: "7.8",
        poster: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=2070&auto=format&fit=crop",
        time: "6:15 PM",
        cinema: "Cinema 3"
    },
    {
        id: 6,
        title: "Polaris Protocol",
        genre: "Action / Spy",
        price: 16,
        rating: "8.5",
        poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2070&auto=format&fit=crop",
        time: "9:15 PM",
        cinema: "Cinema 5"
    }
];

function renderMovies() {
    const grid = document.getElementById('movie-grid');
    if (!grid) return;

    grid.innerHTML = movies.map(movie => `
        <div class="movie-card glass">
            <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
            <div class="movie-info">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <h3 class="movie-title">${movie.title}</h3>
                    <span style="background: var(--accent); color: #000; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: 800;">IMAX</span>
                </div>
                <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 15px;">${movie.genre} • ${movie.rating} Rating</p>
                <button class="reserve-btn" onclick="initBooking(${movie.id})">Reserve Now</button>
            </div>
        </div>
    `).join('');
}
