# Script untuk install Git dan upload ke GitHub
# Jalankan sebagai Administrator untuk install Git

Write-Host "=== Install Git dan Upload ke GitHub ===" -ForegroundColor Green
Write-Host ""

# Cek apakah sudah ada Git
$gitInstalled = $false
try {
    $gitVersion = git --version 2>$null
    if ($gitVersion) {
        Write-Host "✓ Git sudah terinstall: $gitVersion" -ForegroundColor Green
        $gitInstalled = $true
    }
} catch {
    Write-Host "Git belum terinstall" -ForegroundColor Yellow
}

if (-not $gitInstalled) {
    Write-Host ""
    Write-Host "=== INSTALL GIT ===" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Git belum terinstall. Silakan install secara manual:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Download Git dari: https://git-scm.com/download/win" -ForegroundColor White
    Write-Host "2. Jalankan installer dan pilih 'Next' untuk semua opsi default" -ForegroundColor White
    Write-Host "3. Setelah install selesai, tutup dan buka terminal baru" -ForegroundColor White
    Write-Host "4. Jalankan script ini lagi atau jalankan: .\upload-to-github.ps1" -ForegroundColor White
    Write-Host ""
    
    # Coba buka download page
    $open = Read-Host "Buka halaman download Git di browser? (y/n)"
    if ($open -eq "y" -or $open -eq "Y") {
        Start-Process "https://git-scm.com/download/win"
    }
    
    Write-Host ""
    Write-Host "Atau gunakan winget (jika tersedia):" -ForegroundColor Cyan
    Write-Host "winget install --id Git.Git -e --source winget" -ForegroundColor White
    Write-Host ""
    
    # Coba install dengan winget
    $useWinget = Read-Host "Coba install dengan winget? (y/n)"
    if ($useWinget -eq "y" -or $useWinget -eq "Y") {
        Write-Host "Mencoba install dengan winget..." -ForegroundColor Yellow
        winget install --id Git.Git -e --source winget
        Write-Host ""
        Write-Host "Setelah install selesai, restart terminal dan jalankan: .\upload-to-github.ps1" -ForegroundColor Green
    }
    
    exit
}

# Jika Git sudah terinstall, lanjutkan upload
Write-Host ""
Write-Host "=== UPLOAD KE GITHUB ===" -ForegroundColor Cyan
Write-Host ""

# Inisialisasi repository jika belum ada
if (-not (Test-Path ".git")) {
    Write-Host "Menginisialisasi repository Git..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Repository Git diinisialisasi" -ForegroundColor Green
} else {
    Write-Host "✓ Repository Git sudah ada" -ForegroundColor Green
}

Write-Host ""
Write-Host "Menambahkan file ke staging area..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Status file:" -ForegroundColor Cyan
git status --short

Write-Host ""
$commitMessage = Read-Host "Masukkan pesan commit (Enter untuk default)"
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
Write-Host "=== PUSH KE GITHUB ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "PENTING:" -ForegroundColor Yellow
Write-Host "- Username: Masukkan username GitHub Anda" -ForegroundColor White
Write-Host "- Password: Gunakan Personal Access Token (BUKAN password GitHub)" -ForegroundColor White
Write-Host "- Buat token di: https://github.com/settings/tokens" -ForegroundColor White
Write-Host ""

$push = Read-Host "Lanjutkan push ke GitHub? (y/n)"
if ($push -eq "y" -or $push -eq "Y") {
    Write-Host ""
    Write-Host "Mengupload ke GitHub..." -ForegroundColor Yellow
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✓ Upload berhasil!" -ForegroundColor Green
        Write-Host "Repository: https://github.com/muhammadhairudin/syakiratourseruyan" -ForegroundColor Cyan
    } else {
        Write-Host ""
        Write-Host "✗ Upload gagal. Periksa:" -ForegroundColor Red
        Write-Host "1. Username dan token sudah benar" -ForegroundColor Yellow
        Write-Host "2. Repository sudah dibuat di GitHub" -ForegroundColor Yellow
        Write-Host "3. Koneksi internet stabil" -ForegroundColor Yellow
    }
} else {
    Write-Host "Upload dibatalkan." -ForegroundColor Yellow
    Write-Host "Jalankan 'git push -u origin main' secara manual nanti." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Selesai!" -ForegroundColor Green

