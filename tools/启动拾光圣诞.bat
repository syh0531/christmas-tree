@echo off
setlocal
cd /d "%~dp0"
title 拾光圣诞 · 本地预览
set "NODE_EXE="
where node >nul 2>nul && set "NODE_EXE=node"
if not defined NODE_EXE if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"
if not defined NODE_EXE if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_EXE=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined NODE_EXE (
  echo.
  echo  [!] 没有检测到 Node.js，请先安装：https://nodejs.org
  echo.
  pause
  exit /b 1
)
echo.
echo  正在点亮圣诞树 ...
echo  浏览器会自动打开，没打开请手动访问窗口里显示的网址。
echo  关闭这个黑色窗口即停止服务。
echo.
"%NODE_EXE%" "%~dp0serve.mjs"
echo.
echo  服务已停止（退出码 %errorlevel%）。
pause
