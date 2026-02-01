@echo off
chcp 65001 >nul
echo ================================
echo    待办事项 - 快速启动
echo ================================
echo.
echo 正在启动开发服务器...
start npm run dev
echo.
echo 等待服务器启动...
timeout /t 3 /nobreak >nul
echo.
echo 正在打开浏览器...
start http://localhost:5173
echo.
echo ✓ 应用已启动！
echo.
echo 浏览器地址: http://localhost:5173
echo API 地址: http://localhost:3001
echo.
echo 按任意键关闭此窗口...
pause >nul
