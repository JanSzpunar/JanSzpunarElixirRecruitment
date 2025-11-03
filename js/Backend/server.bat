@echo off
cd /d "%~dp0"

echo Instalowanie zależności Node.js...
npm install

echo Odtwarzanie bazy danych...
psql -U postgres -d orders_db -f orders_db.sql

echo Uruchamianie serwera...
node server.js

pause
