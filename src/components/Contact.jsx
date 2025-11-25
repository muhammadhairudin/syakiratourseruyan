import React from 'react'
import { Phone, MapPin, Mail, Instagram, MessageCircle } from 'lucide-react'

const Contact = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/6285249209213', '_blank')
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon",
      content: "0852-4920-9213",
      link: "tel:085249209213",
      color: "text-green-500"
    },
    {
      icon: MapPin,
      title: "Alamat",
      content: "Jl. A. Yani Rt 32 KP-1 Seruyan Hilir-Seruyan",
      link: null,
      color: "text-blue-500"
    },
    {
      icon: Instagram,
      title: "Instagram",
      content: "@syakiratour.official",
      link: "https://instagram.com/syakiratour.official",
      color: "text-pink-500"
    }
  ]

  return (
    <section id="contact" className="py-16 sm:py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Hubungi Kami
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Siap membantu Anda merencanakan perjalanan ibadah umroh yang berkesan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            const content = (
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center h-full">
                <div className={`w-16 h-16 ${info.color} bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-8 h-8 ${info.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-600">
                  {info.content}
                </p>
              </div>
            )

            if (info.link) {
              return (
                <a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : undefined}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block h-full"
                >
                  {content}
                </a>
              )
            }

            return <div key={index}>{content}</div>
          })}
        </div>

        {/* WhatsApp CTA */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 sm:p-12 text-white text-center">
          <MessageCircle className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-4">
            Pesan Sekarang via WhatsApp
          </h3>
          <p className="text-lg text-green-100 mb-6 max-w-2xl mx-auto">
            Dapatkan informasi lengkap dan konsultasi gratis tentang paket umroh yang sesuai dengan kebutuhan Anda
          </p>
          <button
            onClick={handleWhatsApp}
            className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-2 mx-auto"
          >
            <MessageCircle className="w-6 h-6" />
            Chat WhatsApp
          </button>
          <p className="mt-4 text-green-100">
            Muhammad Hairudin - 0852-4920-9213
          </p>
        </div>

        {/* Bank Account Info */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Informasi Pembayaran
          </h3>
          <div className="max-w-md mx-auto">
            <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                  M
                </div>
                <div>
                  <p className="text-sm text-gray-600">Bank Mandiri</p>
                  <p className="font-bold text-gray-900">0310022304276</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 font-semibold mb-2">
                PT. Tekat Arung Samudra (Syakira Tour)
              </p>
              <p className="text-xs text-gray-600 italic">
                * Silakan konfirmasi jika sudah transfer
              </p>
              <p className="text-xs text-red-600 mt-2 font-semibold">
                * Transfer di luar rekening perusahaan kami tidak bertanggung jawab
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

