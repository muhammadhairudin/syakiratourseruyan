@echo off
echo ========================================
echo Upload Proyek ke GitHub
echo ========================================
echo.

REM Cek apakah Git terinstall
git --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Git tidak terdeteksi!
    echo.
    echo Silakan install Git terlebih dahulu:
    echo 1. Download dari: https://git-scm.com/download/win
    echo 2. Install Git
    echo 3. Restart terminal dan jalankan script ini lagi
    pause
    exit /b 1
)

echo [OK] Git terdeteksi
echo.

REM Inisialisasi repository jika belum ada
if not exist ".git" (
    echo Menginisialisasi repository Git...
    git init
    echo [OK] Repository Git diinisialisasi
    echo.
)

echo Menambahkan file ke staging area...
git add .

echo.
echo Status file yang akan di-commit:
git status --short

echo.
set /p commitMsg="Masukkan pesan commit (Enter untuk default): "
if "%commitMsg%"=="" set commitMsg=Initial commit: Syakira Tour Landing Page

echo.
echo Membuat commit...
git commit -m "%commitMsg%"

echo.
echo Mengatur branch utama...
git branch -M main

echo.
echo Menambahkan remote repository...
git remote add origin https://github.com/muhammadhairudin/syakiratourseruyan.git 2>nul
if errorlevel 1 (
    echo Remote sudah ada, mengupdate...
    git remote set-url origin https://github.com/muhammadhairudin/syakiratourseruyan.git
)

echo.
echo ========================================
echo Mengupload ke GitHub...
echo ========================================
echo Catatan: Anda akan diminta username dan password GitHub
echo Gunakan Personal Access Token sebagai password
echo.
set /p confirm="Lanjutkan push ke GitHub? (y/n): "
if /i "%confirm%"=="y" (
    git push -u origin main
    echo.
    echo [OK] Upload selesai!
    echo Buka: https://github.com/muhammadhairudin/syakiratourseruyan
) else (
    echo Upload dibatalkan. Jalankan 'git push -u origin main' secara manual.
)

echo.
echo Selesai!
pause

