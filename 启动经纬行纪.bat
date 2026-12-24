@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 经纬行纪 Meridian 本地全栈服务 (http://localhost:8765)...
start "" "http://localhost:8765/"
python server.py
pause
