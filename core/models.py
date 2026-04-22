from django.db import models

class Movie(models.Model):
    title = models.CharField(max_length=200)
    genre = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    rating = models.CharField(max_length=10)
    poster_url = models.CharField(max_length=500, help_text="Local path or external URL")
    time = models.CharField(max_length=50)
    cinema = models.CharField(max_length=100)

    def __str__(self):
        return self.title

class Ticket(models.Model):
    movie_title = models.CharField(max_length=200)
    user_name = models.CharField(max_length=200)
    cinema = models.CharField(max_length=100)
    time = models.CharField(max_length=50)
    seats = models.CharField(max_length=500, help_text="Comma separated seat numbers")
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    booking_date = models.DateTimeField(auto_now_add=True)
    ticket_id = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return f"{self.ticket_id} - {self.movie_title}"
