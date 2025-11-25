# 🚀 Cara Upload ke GitHub - PANDUAN LENGKAP

## ⚡ CARA CEPAT (Recommended)

### Opsi 1: Menggunakan GitHub Desktop (Paling Mudah)

1. **Download GitHub Desktop:**
   - Buka: https://desktop.github.com/
   - Install aplikasinya

2. **Login ke GitHub:**
   - Buka GitHub Desktop
   - Sign in dengan akun GitHub Anda

3. **Add Repository:**
   - Klik "File" > "Add Local Repository"
   - Pilih folder: `D:\umroh13`
   - Jika belum ada repository, klik "Create a New Repository"
   - Name: `syakiratourseruyan`
   - Local Path: `D:\umroh13`

4. **Publish Repository:**
   - Klik "Publish repository"
   - Pastikan "Keep this code private" tidak dicentang
   - Klik "Publish repository"
   - Selesai! ✅

### Opsi 2: Upload Manual via Web (Tanpa Git)

1. **Buka repository di GitHub:**
   - https://github.com/muhammadhairudin/syakiratourseruyan

2. **Upload file:**
   - Klik "uploading an existing file"
   - Drag & drop semua file dari folder `D:\umroh13` (kecuali `node_modules`)
   - Atau klik "choose your files" dan pilih file satu per satu

3. **Commit:**
   - Masukkan pesan: "Initial commit: Syakira Tour Landing Page"
   - Klik "Commit changes"

### Opsi 3: Install Git dan Upload (Otomatis)

1. **Install Git:**
   - Download: https://git-scm.com/download/win
   - Install dengan default settings
   - Restart terminal setelah install

2. **Jalankan script:**
   ```powershell
   .\install-git-and-upload.ps1
   ```

3. **Ikuti instruksi di script**

---

## 📋 LANGKAH DETAIL (Jika Opsi 1 & 2 Tidak Bisa)

### Step 1: Install Git

1. Download Git: https://git-scm.com/download/win
2. Jalankan installer
3. Pilih semua default options (Next, Next, Next...)
4. Klik Install
5. Setelah selesai, **RESTART TERMINAL/POWERShell**

### Step 2: Konfigurasi Git (Pertama Kali)

Buka PowerShell di folder `D:\umroh13` dan jalankan:

```powershell
git config --global user.name "Muhammad Hairudin"
git config --global user.email "your-email@example.com"
```

Ganti email dengan email GitHub Anda.

### Step 3: Inisialisasi Repository

```powershell
# Masuk ke folder proyek
cd D:\umroh13

# Inisialisasi git
git init

# Tambahkan semua file
git add .

# Commit
git commit -m "Initial commit: Syakira Tour Landing Page"
```

### Step 4: Tambahkan Remote dan Push

```powershell
# Tambahkan remote repository
git remote add origin https://github.com/muhammadhairudin/syakiratourseruyan.git

# Set branch utama
git branch -M main

# Push ke GitHub
git push -u origin main
```

**Saat diminta username dan password:**
- **Username:** Username GitHub Anda
- **Password:** Personal Access Token (BUKAN password GitHub)

### Step 5: Buat Personal Access Token

Jika belum punya token:

1. Buka: https://github.com/settings/tokens
2. Klik "Generate new token" > "Generate new token (classic)"
3. Beri nama: "Syakira Tour Upload"
4. Pilih scope: ✅ **repo** (centang semua)
5. Klik "Generate token"
6. **SALIN TOKEN** (hanya muncul sekali!)
7. Gunakan token sebagai password saat push

---

## ✅ VERIFIKASI

Setelah upload, buka:
https://github.com/muhammadhairudin/syakiratourseruyan

Pastikan semua file sudah ada di repository.

---

## 🔄 UPDATE SETELAH PERUBAHAN

Jika sudah ada repository, untuk update:

```powershell
git add .
git commit -m "Deskripsi perubahan"
git push
```

---

## ❓ TROUBLESHOOTING

### Error: "git is not recognized"
- Git belum terinstall atau belum di PATH
- Install Git dan restart terminal

### Error: "Authentication failed"
- Gunakan Personal Access Token, bukan password
- Pastikan token memiliki scope `repo`

### Error: "Repository not found"
- Pastikan repository sudah dibuat di GitHub
- Pastikan username dan nama repository benar

### Error: "Permission denied"
- Pastikan Anda punya akses ke repository
- Cek apakah repository adalah milik Anda

---

## 📞 BUTUH BANTUAN?

Jika masih ada masalah, coba:
1. Gunakan GitHub Desktop (paling mudah)
2. Upload manual via web browser
3. Atau hubungi support

