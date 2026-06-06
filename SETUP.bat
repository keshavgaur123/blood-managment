@echo off
REM Blood Management System - Quick Start Script for Windows

echo.
echo ================================
echo Blood Management System Setup
echo ================================
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js/npm not found. Please install Node.js.
    pause
    exit /b 1
)

REM Check if composer is installed
where composer >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Composer not found. Please install Composer.
    pause
    exit /b 1
)

REM Check if php is installed
where php >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] PHP not found. Please install PHP (XAMPP recommended).
    pause
    exit /b 1
)

echo [✓] Prerequisites found: Node.js, Composer, PHP

echo.
echo Step 1: Installing Backend Dependencies...
cd backend
call composer install
if %errorlevel% neq 0 (
    echo [ERROR] Composer install failed
    pause
    exit /b 1
)
echo [✓] Backend dependencies installed

echo.
echo Step 2: Generating App Key...
call php artisan key:generate
echo [✓] App key generated

echo.
echo Step 3: Running Database Migrations...
call php artisan migrate
if %errorlevel% neq 0 (
    echo [WARNING] Migration failed. Check your database configuration in .env
)
echo [✓] Migrations completed

cd ..

echo.
echo Step 4: Installing Frontend Dependencies...
cd Frontend
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed
    pause
    exit /b 1
)
echo [✓] Frontend dependencies installed

cd ..

echo.
echo ================================
echo Setup Complete!
echo ================================
echo.
echo Next Steps:
echo.
echo 1. Start Backend:
echo    cd backend
echo    php artisan serve
echo    (Runs on http://localhost:8000)
echo.
echo 2. Start Frontend (new terminal/tab):
echo    cd Frontend
echo    npm run dev
echo    (Runs on http://localhost:5173)
echo.
echo 3. Configure Database (if needed):
echo    Edit backend\.env with your MySQL credentials
echo    Default: root / no password
echo.
echo Documentation:
echo - API_DOCUMENTATION.md - Complete API reference
echo - IMPLEMENTATION_GUIDE.md - Implementation details
echo.
pause
