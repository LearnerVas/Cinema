@echo off
echo Starting CineReserve System...
echo.

REM 1. Setup
echo Checking Django...
py -m pip install django

REM 2. Database
echo Preparing database...
py manage.py makemigrations core
py manage.py migrate
py seed_movies.py

REM 3. Launch
echo Opening browser...
start http://localhost:8000/login

echo Starting server...
py manage.py runserver

pause
