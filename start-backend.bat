@echo off
echo ====================================
echo Starting Backend Server
echo ====================================
cd backend
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
)
echo.
echo Starting backend on port 8080...
echo.
call npm start
pause

