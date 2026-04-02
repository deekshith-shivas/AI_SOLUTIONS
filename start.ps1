# Start Future Simulator (PowerShell)
# Run this script to start both backend and frontend

Write-Host "🚀 Starting Future Simulator..." -ForegroundColor Cyan

# Start backend in a new window
Start-Process powershell -ArgumentList '-NoExit', '-Command', 'Set-Location "c:\1.MY USER\AI\backend"; Write-Host "Backend starting..." -ForegroundColor Green; node src/app.js'

# Wait 2 seconds for backend to init
Start-Sleep 2

# Start frontend in a new window
Start-Process powershell -ArgumentList '-NoExit', '-Command', 'Set-Location "c:\1.MY USER\AI\frontend"; Write-Host "Frontend starting..." -ForegroundColor Cyan; npm run dev'

Write-Host ""
Write-Host "✅ Both servers launched in separate windows!" -ForegroundColor Green
Write-Host "   Backend  → http://localhost:5000" -ForegroundColor Yellow
Write-Host "   Frontend → http://localhost:5173" -ForegroundColor Yellow
Write-Host ""
Write-Host "Open your browser at: http://localhost:5173" -ForegroundColor Magenta
