import React from 'react'

const Logo = ({ size = 'md', showText = true, className = '' }) => {
  const sizes = {
    sm: { logo: 'w-16 h-16', text: 'text-xl', company: 'text-sm' },
    md: { logo: 'w-24 h-24', text: 'text-2xl', company: 'text-base' },
    lg: { logo: 'w-32 h-32', text: 'text-3xl', company: 'text-lg' },
    xl: { logo: 'w-40 h-40', text: 'text-4xl', company: 'text-xl' }
  }

  const currentSize = sizes[size] || sizes.md

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Logo dengan SVG atau gambar */}
      <div className={`${currentSize.logo} mb-3 relative`}>
        {/* Coba load gambar logo, jika tidak ada gunakan SVG */}
        <img
          src="/logo/syakira-tour-logo.png"
          alt="SYAKIRA TOUR Logo"
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.style.display = 'none'
            const svg = e.target.nextElementSibling
            if (svg) svg.style.display = 'block'
          }}
        />
        
        {/* SVG Logo sebagai fallback */}
        <svg
          className="w-full h-full hidden"
          viewBox="0 0 200 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'none' }}
        >
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFD700" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#B8860B" />
            </linearGradient>
          </defs>
          
          {/* Siluet Masjid (Coklat Gelap) - Dua Menara di Sisi */}
          {/* Menara Kiri */}
          <rect x="30" y="20" width="20" height="50" rx="10" fill="#5D4037" />
          <rect x="35" y="15" width="10" height="8" rx="5" fill="#5D4037" />
          
          {/* Menara Kanan */}
          <rect x="150" y="20" width="20" height="50" rx="10" fill="#5D4037" />
          <rect x="155" y="15" width="10" height="8" rx="5" fill="#5D4037" />
          
          {/* Lengkungan Tengah Masjid */}
          <path
            d="M50 70 Q100 30 150 70 L150 100 L50 100 Z"
            fill="#5D4037"
          />
          
          {/* Inner Golden Space (Bagian Tengah) */}
          <path
            d="M60 75 Q100 45 140 75 L140 90 L60 90 Z"
            fill="url(#goldGradient)"
          />
          
          {/* Monogram AS di Tengah */}
          <text
            x="100"
            y="82"
            fontSize="32"
            fontWeight="bold"
            fill="#8B6914"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
            letterSpacing="-2"
          >
            AS
          </text>
          
          {/* Pesawat Emas di Bawah */}
          <g transform="translate(100, 120)">
            {/* Badan Pesawat */}
            <ellipse cx="0" cy="0" rx="25" ry="8" fill="#D4AF37" />
            {/* Sayap */}
            <path
              d="M-25 0 L-20 -8 L20 -8 L25 0 L20 8 L-20 8 Z"
              fill="#D4AF37"
            />
            {/* Ekor */}
            <path
              d="M-25 0 L-30 -5 L-30 5 Z"
              fill="#B8860B"
            />
            {/* Jendela */}
            <circle cx="-10" cy="0" r="2" fill="#8B6914" />
            <circle cx="0" cy="0" r="2" fill="#8B6914" />
            <circle cx="10" cy="0" r="2" fill="#8B6914" />
          </g>
        </svg>
      </div>

      {/* Teks SYAKIRA TOUR */}
      {showText && (
        <div className="text-center">
          <h1 className={`${currentSize.text} font-bold mb-1 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent`}>
            SYAKIRA TOUR
          </h1>
          <p className={`${currentSize.company} text-gray-600 dark:text-gray-300`}>
            PT. TEKAT ARUNG SAMUDRA
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            SK: 02200085223890002
          </p>
        </div>
      )}
    </div>
  )
}

export default Logo

