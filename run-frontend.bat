@echo off
REM Run Angular Frontend on Port 4200
cd /d c:\Users\imedj\tass\frontend

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Node.js is not installed or not in PATH
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Make sure to add it to PATH during installation
    echo.
    pause
    exit /b 1
)

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm is not installed or not in PATH
    echo.
    echo npm should come with Node.js installation
    echo Please reinstall Node.js and ensure npm is in PATH
    echo.
    pause
    exit /b 1
)

echo.
echo ===============================================
echo Installing dependencies (first time only)
echo ===============================================
echo.

REM Install dependencies if node_modules doesn't exist
if not exist node_modules (
    echo Running: npm install
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ERROR: npm install failed
        echo Please check your internet connection and try again
        echo.
        pause
        exit /b 1
    )
)

echo.
echo ===============================================
echo Starting Angular Frontend on Port 4200
echo ===============================================
echo.

npm start
pause
