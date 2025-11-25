import React from 'react'
import { CheckCircle } from 'lucide-react'

const Certifications = () => {
  const certifications = [
    {
      name: "SISKO PATUH",
      description: "Sistem Informasi Kepatuhan"
    },
    {
      name: "KAN",
      description: "Komite Akreditasi Nasional"
    },
    {
      name: "PPIU CERTIFIED",
      description: "Penyelenggara Perjalanan Ibadah Umroh"
    },
    {
      name: "HIMPLUH",
      description: "Himpunan Penyelenggara Umroh & Haji"
    }
  ]

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 sm:p-12 text-white">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Terdaftar & Terjamin
            </h2>
            <p className="text-lg text-blue-100">
              PT. TEKAT ARUNG SAMUDRA (SYAKIRA TOUR) adalah perusahaan resmi yang terdaftar dan memiliki sertifikasi lengkap
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center border border-white/20"
              >
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gold-400" />
                <h3 className="font-bold text-lg mb-2">{cert.name}</h3>
                <p className="text-sm text-blue-100">{cert.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-lg px-6 py-4 border border-white/30">
              <p className="text-sm text-blue-100 mb-1">Nomor SK</p>
              <p className="text-xl font-bold">02200085223890002</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-lg font-semibold mb-2">
              ✓ PASTI TERDAFTAR
            </p>
            <p className="text-lg font-semibold mb-2">
              ✓ PASTI TERJAMIN
            </p>
            <p className="text-lg font-semibold mb-2">
              ✓ PASTI NYAMAN
            </p>
            <p className="text-lg font-semibold">
              ✓ PASTI LENGKAP
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications

