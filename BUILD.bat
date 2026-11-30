@echo off
title Build The Appfinity React
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
call npm run build
pause
