@echo off
chcp 65001 > nul
echo =======================================================
echo   HT PRINT - GITHUB GA YUKLASH (PUSH TO GITHUB)
echo =======================================================
echo.

set GIT_PATH="C:\Users\HP\Desktop\githubbot\mingit\cmd\git.exe"

cd /d "c:\Users\HP\Desktop\sayt HT print"

echo [1/3] Fayllarni tekshirish...
%GIT_PATH% add .

echo [2/3] O'zgarishlarni saqlash (Commit)...
%GIT_PATH% commit -m "HT PRINT web application update"

echo [3/3] GitHub ga yuklash (Push)...
echo Agar oyna chiqsa, brauzer orqali GitHub hisobingizga kiring (Sign in with browser)...
%GIT_PATH% push -u origin main

echo.
echo =======================================================
echo   Bajarildi! GitHub'dagi sahifangizni yangilang:
echo   https://github.com/ziyodamamajanova277-beep/hitechprint
echo =======================================================
echo.
pause
