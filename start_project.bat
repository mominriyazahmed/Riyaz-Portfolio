@echo off
echo Starting Portfolio Project...

:: Start Server
start "Portfolio Server" cmd /k "cd /d %~dp0server && npm start"

:: Start Client
start "Portfolio Client" cmd /k "cd /d %~dp0client && npm run dev"

echo Project started! The browser should open automatically.
echo If not, verify the terminal windows are open and go to http://localhost:5173
pause
