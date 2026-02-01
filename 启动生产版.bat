@echo off
chcp 65001 >nul
echo ================================
echo    待办事项 - 生产模式启动
echo ================================
echo.
echo 正在构建前端...
call npm run build
if errorlevel 1 (
    echo 构建失败，请检查错误
    pause
    exit /b 1
)
echo ✓ 构建完成
echo.
echo 正在启动生产服务器...
set NODE_ENV=production
start npm run server
echo.
echo 等待服务器启动...
timeout /t 2 /nobreak >nul
echo.
echo 正在打开浏览器...
start http://localhost:3001
echo.
echo ✓ 生产环境已启动！
echo.
echo 访问地址: http://localhost:3001
echo.
echo 按任意键关闭此窗口...
pause >nul
