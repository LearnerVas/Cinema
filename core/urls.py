from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login_view, name='login'),
    path('save-ticket/', views.save_ticket, name='save_ticket'),
    path('', views.index, name='index'),
    path('my-tickets/', views.my_tickets, name='my_tickets'),
    path('cinemas/', views.cinemas, name='cinemas'),
    path('offers/', views.offers, name='offers'),
]
