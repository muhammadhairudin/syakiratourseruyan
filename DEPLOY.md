# Panduan Upload ke GitHub

## Langkah-langkah Upload ke GitHub

### 1. Install Git (jika belum terinstall)

Download dan install Git dari: https://git-scm.com/download/win

### 2. Konfigurasi Git (pertama kali)

```bash
git config --global user.name "Muhammad Hairudin"
git config --global user.email "your-email@example.com"
```

### 3. Inisialisasi Repository

Buka terminal/PowerShell di folder proyek (`D:\umroh13`) dan jalankan:

```bash
# Inisialisasi git
git init

# Tambahkan semua file
git add .

# Commit pertama
git commit -m "Initial commit: Syakira Tour Landing Page"
```

### 4. Tambahkan Remote Repository

```bash
git remote add origin https://github.com/muhammadhairudin/syakiratourseruyan.git
```

### 5. Push ke GitHub

```bash
# Set branch utama
git branch -M main

# Push ke GitHub
git push -u origin main
```

Jika diminta username dan password:
- Username: GitHub username Anda
- Password: Gunakan Personal Access Token (bukan password GitHub)
  - Buat token di: GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)

### 6. Verifikasi

Buka browser dan cek: https://github.com/muhammadhairudin/syakiratourseruyan

## Update Repository (setelah perubahan)

```bash
# Lihat perubahan
git status

# Tambahkan file yang berubah
git add .

# Commit perubahan
git commit -m "Deskripsi perubahan"

# Push ke GitHub
git push
```

## Deploy ke GitHub Pages

1. Buka repository di GitHub
2. Settings > Pages
3. Source: Deploy from a branch
4. Branch: main, folder: / (root)
5. Save

Atau gunakan GitHub Actions untuk auto-deploy dari folder `dist`.

