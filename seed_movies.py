import os
import django
from decimal import Decimal

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'movie_reservation.settings')
django.setup()

from core.models import Movie

def seed():
    print("Seeding movie data...")
    movies = [
        {
            "title": "Neon Horizon",
            "genre": "Sci-Fi / Action",
            "price": Decimal("15.00"),
            "rating": "8.9",
            "poster_url": "/static/img/neon_horizon.png",
            "time": "8:30 PM",
            "cinema": "Cinema 1"
        },
        {
            "title": "The Silent Void",
            "genre": "Thriller / Horror",
            "price": Decimal("12.00"),
            "rating": "7.5",
            "poster_url": "/static/img/silent_void.png",
            "time": "9:00 PM",
            "cinema": "Cinema 4"
        },
        {
            "title": "Emerald City",
            "genre": "Fantasy / Adventure",
            "price": Decimal("14.00"),
            "rating": "9.2",
            "poster_url": "/static/img/emerald_city.png",
            "time": "7:45 PM",
            "cinema": "Cinema 2"
        },
        {
            "title": "Midnight Drift",
            "genre": "Crime / Drama",
            "price": Decimal("13.00"),
            "rating": "8.1",
            "poster_url": "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=2070&auto=format&fit=crop",
            "time": "10:30 PM",
            "cinema": "Cinema 6"
        }
    ]

    for m_data in movies:
        obj, created = Movie.objects.get_or_create(
            title=m_data['title'],
            defaults=m_data
        )
        if created:
            print(f"Created: {m_data['title']}")
        else:
            print(f"Skipped (already exists): {m_data['title']}")
    
    print("Done!")

def create_admin():
    from django.contrib.auth import get_user_model
    User = get_user_model()
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser('admin', 'admin@example.com', 'admin')
        print("Admin account created: admin / admin")
    else:
        print("Admin account already exists.")

if __name__ == '__main__':
    create_admin()
    seed()
