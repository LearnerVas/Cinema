from django.contrib import admin
from .models import Movie, Ticket

@admin.register(Movie)
class MovieAdmin(admin.ModelAdmin):
    list_display = ('title', 'genre', 'price', 'time', 'cinema')
    search_fields = ('title',)

@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = ('ticket_id', 'movie_title', 'user_name', 'total_price', 'booking_date')
    list_filter = ('movie_title', 'booking_date')
    search_fields = ('ticket_id', 'user_name')
