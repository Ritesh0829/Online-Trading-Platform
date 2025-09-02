# Zerodha Trading Platform Startup Script
# This script starts all three components of the trading platform

Write-Host "🚀 Starting Zerodha Trading Platform..." -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Function to start a service in a new terminal
function Start-Service {
    param(
        [string]$ServiceName,
        [string]$Directory,
        [string]$Command,
        [int]$Port
    )
    
    Write-Host "Starting $ServiceName on port $Port..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$Directory'; $Command"
    Start-Sleep -Seconds 2
}

# Start Backend (Node.js server on port 3002)
Start-Service -ServiceName "Backend API" -Directory "backend" -Command "npm start" -Port 3002

# Wait a bit for backend to initialize
Start-Sleep -Seconds 3

# Start Frontend (React app on port 3000)
Start-Service -ServiceName "Frontend Website" -Directory "frontend" -Command "npm start" -Port 3000

# Wait a bit for frontend to initialize
Start-Sleep -Seconds 3

# Start Dashboard (React app on port 3001)
Start-Service -ServiceName "Trading Dashboard" -Directory "dashboard" -Command "npm start" -Port 3001

Write-Host ""
Write-Host "✅ All services are starting up!" -ForegroundColor Green
Write-Host "📱 Frontend Website: http://localhost:3000" -ForegroundColor Cyan
Write-Host "📊 Trading Dashboard: http://localhost:3001" -ForegroundColor Cyan
Write-Host "🔧 Backend API: http://localhost:3002" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Wait a few moments for all services to fully load..." -ForegroundColor Yellow
Write-Host "🛑 Press Ctrl+C in each terminal window to stop the services" -ForegroundColor Red
