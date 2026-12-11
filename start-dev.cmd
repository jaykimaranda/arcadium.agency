@echo off
title Arcadium dev server
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org then run this again.
  pause
  exit /b 1
)

for /f "tokens=1 delims=." %%v in ('node -p "process.versions.node"') do set NODE_MAJOR=%%v
echo Node version:
node -v
if %NODE_MAJOR% LSS 22 (
  echo Astro 6 needs Node 22.12 or newer. Update from https://nodejs.org then run this again.
  pause
  exit /b 1
)

if not exist node_modules (
  echo.
  echo Installing dependencies - first run only, takes a minute...
  call npm install
  if errorlevel 1 (
    echo npm install failed. See the error above.
    pause
    exit /b 1
  )
)

echo.
echo Starting the dev server - your browser will open at http://localhost:4321
echo Press Ctrl+C in this window to stop it.
call npm run dev -- --open
pause
