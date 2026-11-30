@echo off
title The Appfinity React
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
call npm run dev
pause
