@echo off
echo ===================================================
echo  Starting MindCare - Mental Health Directory Platform
echo ===================================================
echo.
cd /d "%~dp0backend"
echo Launching server at http://localhost:5000 ...
start "" http://localhost:5000
node server.js
pause
