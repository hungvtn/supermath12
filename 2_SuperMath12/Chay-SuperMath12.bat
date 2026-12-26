@echo off
chcp 65001 >nul
title SuperMath12 — Nền tảng Học Toán 12 GDPT 2018

echo ========================================================
echo    SUPERMATH12 — HỌC TOÁN 12 CHƯƠNG TRÌNH MỚI (GDPT 2018)
echo ========================================================
echo.
echo [*] Đang kiểm tra môi trường Python...

python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [!] KHÔNG TÌM THẤY PYTHON TRÊN MÁY TÍNH CỦA BẠN!
    echo [*] Vui lòng cài đặt Python (từ https://www.python.org hoặc Microsoft Store)
    echo [*] Khi cài đặt, hãy tích chọn "[x] Add Python to PATH".
    echo.
    pause
    exit /b
)

echo [*] Môi trường Python: Sẵn sàng!
echo [*] Đang khởi động máy chủ SuperMath12 tại cổng 8765...
echo [*] Đang tự động mở trình duyệt web...
echo.

start "" "http://localhost:8765/"
python server.py

pause
