@echo off
chcp 65001 >nul
title 旅行知识库 · 本地服务
cd /d "%~dp0"
echo 正在启动「旅行知识库」本地服务 (http://localhost:8765/) ...
start "" http://localhost:8765/
python server.py
pause
