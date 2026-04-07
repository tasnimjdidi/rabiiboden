@echo off
REM Run Spring Boot Backend on Port 8080
cd /d c:\Users\imedj\tass\backend

REM Check if Maven is installed
where mvn >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Maven is not installed or not in PATH
    echo.
    echo Please install Maven from: https://maven.apache.org/download.cgi
    echo And add it to your PATH environment variable
    echo.
    pause
    exit /b 1
)

echo.
echo ===============================================
echo Starting Spring Boot Backend on Port 8080
echo ===============================================
echo.

mvn spring-boot:run
pause
