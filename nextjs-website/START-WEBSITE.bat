@echo off
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js is missing. Install the LTS version from https://nodejs.org and start this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo First start: installing. This happens only once and needs internet.
  call npm install || goto failed
)
if not exist .next\BUILD_ID (
  echo Building the website...
  call npm run build || goto failed
)
echo Open http://localhost:3000 in your browser. Close this window to stop the website.
start "" /b cmd /c "timeout /t 4 >nul & start http://localhost:3000"
call npm start
pause
exit /b

:failed
echo Something went wrong. Please send a picture of this window.
pause
