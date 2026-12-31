@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Download it from https://nodejs.org and run this file again.
  pause
  exit /b 1
)
start "" /b cmd /c "timeout /t 1 /nobreak >nul & start http://localhost:8034/"
node lan-server.js 8034
pause
