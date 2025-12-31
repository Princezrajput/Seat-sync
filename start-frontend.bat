@echo off
echo ====================================
echo Starting Frontend Server
echo ====================================
cd frontend
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
)
echo.
echo Starting frontend on port 3000...
echo.
set NODE_OPTIONS=--openssl-legacy-provider
call npm start
pause

