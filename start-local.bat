@echo off
title Rutwik Tambe Portfolio — Local Server
echo Starting local portfolio server at http://127.0.0.1:4173
echo Close this window to stop the server.
echo.
start "" "http://127.0.0.1:4173"
python -m http.server 4173 --bind 127.0.0.1 --directory "%~dp0"
pause
