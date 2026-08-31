@echo off
title IP Lab EX 6 Server
echo ========================================================
echo        Starting Ticket Booking App (Node.js Server)
echo ========================================================
echo Server URL: http://localhost:3000
echo Press Ctrl+C in this window to stop the server.
echo.
start http://localhost:3000
node server.js
pause
