# Syakira Tour Seruyan - Landing Page

Landing page profesional dan informatif untuk iklan Facebook dan Instagram Syakira Tour Seruyan.

🔗 **Live Demo:** [https://muhammadhairudin.github.io/syakiratourseruyan/](https://muhammadhairudin.github.io/syakiratourseruyan/)

## 🚀 Teknologi

- **React 18** - Library UI modern
- **Vite** - Build tool yang cepat
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## 📦 Fitur

- ✅ Hero section dengan CTA yang menarik
- ✅ Gallery poster promosi dengan modal zoom
- ✅ Showcase 3 paket Umroh (I'tikaf Ramadan, Umroh Hemat, Umroh Akbar Premium)
- ✅ Informasi lengkap: hotel, maskapai, fasilitas, harga
- ✅ Section keunggulan dan sertifikasi
- ✅ Integrasi WhatsApp untuk booking
- ✅ Informasi kontak dan rekening bank
- ✅ Desain responsif (mobile-first)
- ✅ Animasi dan transisi yang smooth
- ✅ Logo SYAKIRA TOUR terintegrasi

## 🛠️ Instalasi & Menjalankan

### Prerequisites

- Node.js 16+ dan npm

### Windows PowerShell

Jika mengalami masalah dengan Execution Policy, gunakan salah satu cara berikut:

**Cara 1: Menggunakan script PowerShell**
```powershell
.\start-dev.ps1
```

**Cara 2: Menggunakan batch file**
```cmd
start-dev.bat
```

**Cara 3: Langsung dengan execution policy bypass**
```powershell
powershell -ExecutionPolicy Bypass -Command "npm run dev"
```

**Cara 4: Set execution policy (satu kali)**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
npm run dev
```

### Normal (tanpa masalah execution policy)

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

Development server akan berjalan di `http://localhost:3000`

## 📱 Paket yang Tersedia

1. **UMRAH I'TIKAF RAMADAN** - 9 Hari, IDR 29,5 JT
2. **UMROH HEMAT** - 12 Hari, IDR 30,9 JT (DP: 5 JT)
3. **UMROH AKBAR 2026 PREMIUM** - 12 Hari, IDR 37,9 JT

## 📞 Kontak

- **Telepon**: 0852-4920-9213 (Muhammad Hairudin)
- **Instagram**: [@syakiratour.official](https://instagram.com/syakiratour.official)
- **Alamat**: Jl. A. Yani Rt 32 KP-1 Seruyan Hilir-Seruyan

## 🏦 Rekening Bank

- **Bank Mandiri**: 0310022304276
- **Atas Nama**: PT. Tekat Arung Samudra (Syakira Tour)

## 📄 Lisensi

PT. TEKAT ARUNG SAMUDRA (SYAKIRA TOUR)
SK: 02200085223890002

## 📁 Struktur Proyek

```
umroh13/
├── public/
│   ├── logo/
│   │   └── syakira-tour-logo.png
│   └── posters/
│       ├── poster-itikaf-ramadan.jpeg
│       ├── poster-umroh-hemat.jpeg
│       └── poster-umroh-akbar.jpeg
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Gallery.jsx
│   │   ├── Packages.jsx
│   │   ├── Features.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Logo.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Deploy ke GitHub Pages

1. Install GitHub CLI atau gunakan Git GUI
2. Inisialisasi repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Syakira Tour Landing Page"
   git branch -M main
   git remote add origin https://github.com/muhammadhairudin/syakiratourseruyan.git
   git push -u origin main
   ```

3. Setup GitHub Pages:
   - Buka Settings > Pages di repository GitHub
   - Source: Deploy from a branch
   - Branch: main, folder: / (root)
   - Save

4. Build untuk production:
   ```bash
   npm run build
   ```

5. Deploy dist folder ke gh-pages branch atau gunakan GitHub Actions

## ⚠️ Troubleshooting

### Masalah PowerShell Execution Policy

Jika muncul error "cannot be loaded because running scripts is disabled", gunakan salah satu solusi di atas atau:

1. Buka PowerShell sebagai Administrator
2. Jalankan: `Set-ExecutionPolicy RemoteSigned`
3. Pilih `Y` untuk yes

Atau gunakan file `start-dev.ps1` atau `start-dev.bat` yang sudah disediakan.

## 👨‍💻 Developer

Muhammad Hairudin - [GitHub](https://github.com/muhammadhairudin)

---

Made with ❤️ for Syakira Tour Seruyan
