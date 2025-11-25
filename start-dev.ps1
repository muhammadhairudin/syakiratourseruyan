# Script untuk menjalankan development server
# Mengatasi masalah PowerShell Execution Policy

Write-Host "Starting Syakira Tour Development Server..." -ForegroundColor Green
Write-Host ""

# Set execution policy untuk session ini (tidak permanen)
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force

# Jalankan npm dev
npm run dev

