@echo off
echo 🚀 Starting Zerodha Trading Platform...
echo =====================================

echo.
echo Starting Backend API Server...
start "Backend API" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak > nul

echo Starting Frontend Website...
start "Frontend Website" cmd /k "cd frontend && npm start"

timeout /t 3 /nobreak > nul

echo Starting Trading Dashboard...
start "Trading Dashboard" cmd /k "cd dashboard && npm start"

echo.
echo ✅ All services are starting up!
echo 📱 Frontend Website: http://localhost:3000
echo 📊 Trading Dashboard: http://localhost:3001
echo 🔧 Backend API: http://localhost:3002
echo.
echo 💡 Wait a few moments for all services to fully load...
echo 🛑 Close the command windows to stop the services
echo.
pause
