@echo off
echo ====================================================
echo   CINERESERVE | INITIAL SETUP WIZARD
echo ====================================================
echo.
echo This script will prepare the system for its first run.
echo.

:: 1. Check Python
echo [1/4] Checking Python installation...
py --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python not found! Please install Python from python.org
    echo Make sure to check "Add Python to PATH" during installation.
    pause
    exit /b
)
echo Python detected successfully.

:: 2. Install Dependencies
echo.
echo [2/4] Installing required libraries (Django)...
py -m pip install django
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies. Check your internet connection.
    pause
    exit /b
)

:: 3. Build Database
echo.
echo [3/4] Initializing database structure...
py manage.py makemigrations core
py manage.py migrate
if %errorlevel% neq 0 (
    echo [ERROR] Database initialization failed.
    pause
    exit /b
)

:: 4. Seed Data
echo.
echo [4/4] Creating Admin account and seeding Movie Library...
py seed_movies.py
if %errorlevel% neq 0 (
    echo [ERROR] Data seeding failed.
    pause
    exit /b
)

echo.
echo ====================================================
echo   SETUP COMPLETE!
echo ====================================================
echo.
echo You can now use 'run_system.bat' to start the server.
echo.
echo Admin Login: admin / admin
echo.
pause
