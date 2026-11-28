-@echo off
setlocal
title Interview-AI Launcher

set "ROOT=%~dp0"
echo Starting Interview-AI (all 4 services)...
echo Project root: %ROOT%
echo.

start "Interview-AI [1/4] AI Engine (Port 5000)" cmd /k "cd /d "%ROOT%ai" && python -m app.main"
start "Interview-AI [2/4] Node Backend (Port 8000)" cmd /k "cd /d "%ROOT%backend" && npm start"

timeout /t 3 /nobreak >nul

start "Interview-AI [3/4] Admin Portal (Port 3000)" cmd /k "cd /d "%ROOT%frontend" && npm start"
start "Interview-AI [4/4] Candidate Portal (Port 3001)" cmd /k "cd /d "%ROOT%user_frontend" && set BROWSER=none && npm start"

echo.
echo All 4 service terminals have been launched!
echo   - AI Engine:        http://127.0.0.1:5000
echo   - Node Backend:     http://localhost:8000
echo   - Admin Portal:     http://localhost:3000  (opens in browser)
echo   - Candidate Portal: http://localhost:3001  (open candidate invite links here)
echo.
echo Keep the 4 terminal windows open during your demo. Close them or press Ctrl+C in each to stop.
pause
