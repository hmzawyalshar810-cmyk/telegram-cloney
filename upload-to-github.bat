@echo off
REM ============================================
REM Telegram Clone - GitHub Upload Script
REM ============================================

echo.
echo ╔════════════════════════════════════════╗
echo ║  GitHub Upload Guide - Windows         ║
echo ╚════════════════════════════════════════╝
echo.

REM Check if Git is installed
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ✗ Git is not installed!
    echo.
    echo اذهب لـ: https://git-scm.com/download/win
    echo ثبت Git ثم جرّب مرة ثانية
    pause
    exit /b 1
)

echo ✓ Git is installed
echo.

REM Ask for GitHub username and repo name
set /p username="Enter your GitHub username: "
set /p repo="Enter repository name (or press Enter for 'telegram-clone'): "

if "%repo%"=="" set repo=telegram-clone

echo.
echo الخطوات:
echo ========
echo.
echo 1. اذهب لـ: https://github.com/new
echo 2. أنشئ repository اسمه: %repo%
echo 3. خلي الـ README فارغ (don't initialize)
echo 4. اضغط "Create repository"
echo 5. اضغط ENTER هنا لما تنتهي...
pause

echo.
echo جاري الرفع...
echo.

cd /d "d:\مجلد جديد (5)\telegram-clone"

REM Set remote URL
git remote add origin https://github.com/%username%/%repo%.git

REM Push to GitHub
git branch -M main
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ✓ تم الرفع بنجاح!
    echo.
    echo الرابط:
    echo https://github.com/%username%/%repo%
    echo.
) else (
    echo.
    echo ✗ حدث خطأ في الرفع
    echo.
    echo حاول مرة ثانية أو اطلب مساعدة من:
    echo https://github.com/settings/personal-access-tokens
    echo.
)

pause
