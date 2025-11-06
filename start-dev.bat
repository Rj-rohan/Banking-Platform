@echo off
echo ========================================
echo Starting Banking Platform
echo ========================================
echo.

echo [1/3] Checking MongoDB...
echo Make sure MongoDB is running on localhost:27017
echo.

echo [2/3] Starting Backend (Spring Boot)...
start cmd /k "cd /d %~dp0 && mvn spring-boot:run"
timeout /t 5

echo [3/3] Starting Frontend (React)...
start cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ========================================
echo Banking Platform is starting...
echo Backend: http://localhost:8080
echo Frontend: http://localhost:5173
echo ========================================
