# Script Upload ke GitHub - Jalankan ini!
# Pastikan sudah buka PowerShell di folder D:\umroh13

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  UPLOAD KE GITHUB - SYAKIRA TOUR" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Cek Git
$gitPath = $null
$possiblePaths = @(
    "C:\Program Files\Git\bin\git.exe",
    "C:\Program Files (x86)\Git\bin\git.exe",
    "$env:LOCALAPPDATA\Programs\Git\bin\git.exe"
)

foreach ($path in $possiblePaths) {
    if (Test-Path $path) {
        $gitPath = $path
        break
    }
}

# Cek di PATH
if (-not $gitPath) {
    try {
        $null = Get-Command git -ErrorAction Stop
        $gitPath = "git"
    } catch {
        # Git tidak ditemukan
    }
}

if (-not $gitPath) {
    Write-Host "❌ Git belum terinstall!" -ForegroundColor Red
    Write-Host ""
    Write-Host "PILIH SALAH SATU:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Install Git dengan winget (otomatis):" -ForegroundColor Cyan
    Write-Host "   winget install --id Git.Git -e --source winget" -ForegroundColor White
    Write-Host ""
    Write-Host "2. Download manual:" -ForegroundColor Cyan
    Write-Host "   https://git-scm.com/download/win" -ForegroundColor White
    Write-Host ""
    Write-Host "3. Gunakan GitHub Desktop (paling mudah):" -ForegroundColor Cyan
    Write-Host "   https://desktop.github.com/" -ForegroundColor White
    Write-Host ""
    Write-Host "4. Upload manual via web browser:" -ForegroundColor Cyan
    Write-Host "   Buka: https://github.com/muhammadhairudin/syakiratourseruyan" -ForegroundColor White
    Write-Host "   Klik 'uploading an existing file'" -ForegroundColor White
    Write-Host ""
    
    $install = Read-Host "Install Git dengan winget sekarang? (y/n)"
    if ($install -eq "y" -or $install -eq "Y") {
        Write-Host "Menginstall Git..." -ForegroundColor Yellow
        winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
        Write-Host ""
        Write-Host "✅ Git terinstall! Silakan RESTART TERMINAL dan jalankan script ini lagi." -ForegroundColor Green
    }
    exit
}

Write-Host "✅ Git ditemukan!" -ForegroundColor Green
Write-Host ""

# Inisialisasi repository
if (-not (Test-Path ".git")) {
    Write-Host "Menginisialisasi repository..." -ForegroundColor Yellow
    & $gitPath init
    Write-Host "✅ Repository diinisialisasi" -ForegroundColor Green
}

# Add files
Write-Host ""
Write-Host "Menambahkan file..." -ForegroundColor Yellow
& $gitPath add .

# Commit
Write-Host ""
Write-Host "Membuat commit..." -ForegroundColor Yellow
$commitMsg = "Initial commit: Syakira Tour Landing Page"
& $gitPath commit -m $commitMsg

# Set branch
Write-Host ""
Write-Host "Mengatur branch..." -ForegroundColor Yellow
& $gitPath branch -M main

# Remote
Write-Host ""
Write-Host "Menambahkan remote..." -ForegroundColor Yellow
$remoteCheck = & $gitPath remote get-url origin 2>$null
if ($remoteCheck) {
    & $gitPath remote set-url origin https://github.com/muhammadhairudin/syakiratourseruyan.git
} else {
    & $gitPath remote add origin https://github.com/muhammadhairudin/syakiratourseruyan.git
}

# Push
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  PUSH KE GITHUB" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  PENTING:" -ForegroundColor Yellow
Write-Host "   Username: Masukkan username GitHub Anda" -ForegroundColor White
Write-Host "   Password: Gunakan Personal Access Token" -ForegroundColor White
Write-Host "   (BUKAN password GitHub biasa!)" -ForegroundColor White
Write-Host ""
Write-Host "   Buat token di: https://github.com/settings/tokens" -ForegroundColor Cyan
Write-Host ""

$push = Read-Host "Lanjutkan push? (y/n)"
if ($push -eq "y" -or $push -eq "Y") {
    Write-Host ""
    Write-Host "Mengupload..." -ForegroundColor Yellow
    & $gitPath push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅✅✅ UPLOAD BERHASIL! ✅✅✅" -ForegroundColor Green
        Write-Host ""
        Write-Host "Repository: https://github.com/muhammadhairudin/syakiratourseruyan" -ForegroundColor Cyan
    } else {
        Write-Host ""
        Write-Host "❌ Upload gagal. Cek:" -ForegroundColor Red
        Write-Host "   1. Username dan token benar" -ForegroundColor Yellow
        Write-Host "   2. Repository sudah dibuat di GitHub" -ForegroundColor Yellow
    }
} else {
    Write-Host "Upload dibatalkan." -ForegroundColor Yellow
    Write-Host "Jalankan: git push -u origin main" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Selesai!" -ForegroundColor Green

