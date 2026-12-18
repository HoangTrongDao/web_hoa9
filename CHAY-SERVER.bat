@echo off
chcp 65001 >nul
cd /d "%~dp0"
where java >nul 2>nul
if errorlevel 1 (
    echo Khong tim thay Java (JDK 11+).
    echo Ban van co the mo truc tiep frontend\index.html de dung che do Offline.
    pause
    exit /b 1
)
start "" http://localhost:8080
java backend/simple-server/SimpleJavaServer.java
pause
