from django.views.decorators.csrf import csrf_exempt
import json
from django.http import JsonResponse
from .models import Movie, Ticket

@csrf_exempt
def save_ticket(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        try:
            Ticket.objects.create(
                movie_title=data['movieTitle'],
                user_name=data['userName'],
                cinema=data['cinema'],
                time=data['time'],
                seats=", ".join(data['seats']),
                total_price=data['total'],
                ticket_id=data['id']
            )
            return JsonResponse({'status': 'success'})
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return JsonResponse({'status': 'invalid method'}, status=405)

from django.shortcuts import render

def index(request):
    movies = Movie.objects.all()
    return render(request, 'core/index.html', {'movies': movies})

def login_view(request):
    return render(request, 'core/login.html')

def my_tickets(request):
    return render(request, 'core/my_tickets.html')

def cinemas(request):
    return render(request, 'core/cinemas.html')

def offers(request):
    return render(request, 'core/offers.html')
