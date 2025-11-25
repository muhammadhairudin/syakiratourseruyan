# Script untuk upload proyek ke GitHub
# Pastikan Git sudah terinstall terlebih dahulu

Write-Host "=== Upload Proyek ke GitHub ===" -ForegroundColor Green
Write-Host ""

# Cek apakah Git terinstall
try {
    $gitVersion = git --version
    Write-Host "✓ Git terdeteksi: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git tidak terdeteksi!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Silakan install Git terlebih dahulu:" -ForegroundColor Yellow
    Write-Host "1. Download dari: https://git-scm.com/download/win" -ForegroundColor Yellow
    Write-Host "2. Install Git" -ForegroundColor Yellow
    Write-Host "3. Restart terminal dan jalankan script ini lagi" -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "Repository: https://github.com/muhammadhairudin/syakiratourseruyan.git" -ForegroundColor Cyan
Write-Host ""

# Cek apakah sudah ada git repository
if (Test-Path ".git") {
    Write-Host "✓ Repository Git sudah diinisialisasi" -ForegroundColor Green
} else {
    Write-Host "Menginisialisasi repository Git..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Repository Git diinisialisasi" -ForegroundColor Green
}

Write-Host ""
Write-Host "Menambahkan file ke staging area..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Status file yang akan di-commit:" -ForegroundColor Cyan
git status --short

Write-Host ""
$commitMessage = Read-Host "Masukkan pesan commit (atau tekan Enter untuk 'Initial commit: Syakira Tour Landing Page')"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Initial commit: Syakira Tour Landing Page"
}

Write-Host ""
Write-Host "Membuat commit..." -ForegroundColor Yellow
git commit -m $commitMessage

Write-Host ""
Write-Host "Mengatur branch utama..." -ForegroundColor Yellow
git branch -M main

Write-Host ""
Write-Host "Menambahkan remote repository..." -ForegroundColor Yellow
$remoteExists = git remote get-url origin 2>$null
if ($remoteExists) {
    Write-Host "Remote 'origin' sudah ada: $remoteExists" -ForegroundColor Yellow
    $update = Read-Host "Update remote? (y/n)"
    if ($update -eq "y" -or $update -eq "Y") {
        git remote set-url origin https://github.com/muhammadhairudin/syakiratourseruyan.git
        Write-Host "✓ Remote diupdate" -ForegroundColor Green
    }
} else {
    git remote add origin https://github.com/muhammadhairudin/syakiratourseruyan.git
    Write-Host "✓ Remote ditambahkan" -ForegroundColor Green
}

Write-Host ""
Write-Host "Mengupload ke GitHub..." -ForegroundColor Yellow
Write-Host "Catatan: Anda akan diminta username dan password GitHub" -ForegroundColor Cyan
Write-Host "Gunakan Personal Access Token sebagai password (bukan password GitHub)" -ForegroundColor Cyan
Write-Host ""

$push = Read-Host "Lanjutkan push ke GitHub? (y/n)"
if ($push -eq "y" -or $push -eq "Y") {
    git push -u origin main
    Write-Host ""
    Write-Host "✓ Upload selesai!" -ForegroundColor Green
    Write-Host "Buka: https://github.com/muhammadhairudin/syakiratourseruyan" -ForegroundColor Cyan
} else {
    Write-Host "Upload dibatalkan. Jalankan 'git push -u origin main' secara manual." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Selesai!" -ForegroundColor Green

