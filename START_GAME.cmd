@echo off
chcp 65001 >nul
cd /d "%~dp0"
title AEGIS Local Game Server

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to run this game.
  echo Install Node.js, then double-click START_GAME.cmd again.
  pause
  exit /b 1
)

if not exist "node_modules\vite\bin\vite.js" (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 goto :failed
)

echo Building AEGIS...
call npm run build
if errorlevel 1 goto :failed

start "" "http://127.0.0.1:4173"
echo Keep this window open while playing.
node server.mjs
exit /b 0

:failed
echo.
echo Build failed. See the messages above.
pause
exit /b 1
