import React from 'react'
import { Phone, MapPin, Instagram, MessageCircle } from 'lucide-react'
import Logo from './Logo'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-8">
          {/* Company Info */}
          <div className="flex flex-col">
            <div className="mb-4">
              <Logo size="md" showText={false} className="mb-3" />
            </div>
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              SYAKIRA TOUR
            </h3>
            <p className="text-gray-300 mb-2 text-sm font-medium">
              PT. TEKAT ARUNG SAMUDRA
            </p>
            <p className="text-gray-400 text-xs mb-4">
              SK: 02200085223890002
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Perjalanan Ibadah Umroh Terpercaya dengan Pelayanan Terbaik
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-5 text-white">Kontak</h4>
            <div className="space-y-4">
              <a
                href="tel:085249209213"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">0852-4920-9213</span>
              </a>
              <div className="flex items-start gap-3 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm leading-relaxed">
                  Jl. A. Yani Rt 32 KP-1<br />
                  Seruyan Hilir-Seruyan
                </span>
              </div>
              <a
                href="https://instagram.com/syakiratour.official"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-pink-400 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-pink-500/20 transition-colors">
                  <Instagram className="w-4 h-4" />
                </div>
                <span className="text-sm">@syakiratour.official</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-5 text-white">Tautan Cepat</h4>
            <div className="space-y-3">
              <a
                href="#gallery"
                className="block text-gray-300 hover:text-white transition-colors duration-200 text-sm py-1 hover:translate-x-1 transform"
              >
                Poster Promosi
              </a>
              <a
                href="#packages"
                className="block text-gray-300 hover:text-white transition-colors duration-200 text-sm py-1 hover:translate-x-1 transform"
              >
                Paket Umroh
              </a>
              <a
                href="#contact"
                className="block text-gray-300 hover:text-white transition-colors duration-200 text-sm py-1 hover:translate-x-1 transform"
              >
                Hubungi Kami
              </a>
              <a
                href="https://wa.me/6285249209213"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-green-400 hover:text-green-300 transition-all duration-200 group mt-4"
              >
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} PT. TEKAT ARUNG SAMUDRA (SYAKIRA TOUR). All rights reserved.
            </p>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span className="text-gray-500 text-xs">✓</span>
              <span className="text-gray-500 text-xs">Terdaftar dan Terjamin</span>
              <span className="text-gray-600">|</span>
              <span className="text-gray-500 text-xs">Sertifikasi PPIU</span>
              <span className="text-gray-600">|</span>
              <span className="text-gray-500 text-xs">KAN Certified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

