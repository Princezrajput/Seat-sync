@echo off
echo ====================================
echo Starting Frontend Server
echo ====================================
cd /d "%~dp0"
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
)
echo.
echo Starting frontend on port 3000...
echo Setting NODE_OPTIONS for Node.js v17+ compatibility...
set NODE_OPTIONS=--openssl-legacy-provider
call npm start
pause

