import React from 'react'
import { Calendar, MapPin, Plane, Hotel, Star, CheckCircle, Train } from 'lucide-react'

const Packages = () => {
  const packages = [
    {
      id: 1,
      title: "UMRAH I'TIKAF RAMADAN",
      subtitle: "Paket 9 Hari",
      price: "29,5 JT",
      duration: "9 Hari",
      dates: "4 - 12 Maret 2026",
      hijri: "14 - 22 Ramadhan 1447H",
      departure: "PalangkaRAYA",
      capacity: "70 Seat",
      hotelMakkah: "Snood Ajyad",
      hotelMakkahStars: 4,
      hotelMadinah: "Rua Internasional",
      hotelMadinahStars: 4,
      airline: "Lion Air",
      guide: "Ustadz Malik Ashari",
      features: [
        "Tiket PP",
        "Bus Full AC",
        "Visa",
        "Koper dll",
        "Tour Quba",
        "Tour Leader",
        "Muthowif",
        "Handling",
        "Manasik",
        "Air Zamzam 5L"
      ],
      highlight: true,
      color: "from-green-500 to-emerald-600"
    },
    {
      id: 2,
      title: "UMROH HEMAT",
      subtitle: "2x Jum'at - Promo Regular",
      price: "30,9 JT",
      duration: "12 Hari",
      dates: ["03 Des 2025", "14 Jan 2026", "04 Feb 2026", "25 Mar 2026"],
      period: "Desember 2025 - Maret 2026",
      departure: "Kuala Pembuang",
      flightRoute: "PKY-JKT-JED (Connecting Flight)",
      hotelMakkah: "Kayan Arayya",
      hotelMakkahStars: 3,
      hotelMadinah: "Mukhtarat Golden",
      hotelMadinahStars: 3,
      airline: "Lion Air",
      features: [
        "Hotel Bintang 3",
        "Bus AC Full Perjalanan",
        "Bimbingan Manasik Umroh",
        "Tiket Pesawat PP",
        "Perlengkapan Ibadah"
      ],
      dp: "5 JT",
      color: "from-blue-500 to-cyan-600"
    },
    {
      id: 3,
      title: "UMROH AKBAR 2026",
      subtitle: "Paket Premium",
      price: "37,9 JT",
      duration: "12 Hari",
      dates: "02 Juli 2026",
      departure: "Kuala Pembuang",
      hotelMakkah: "Azka Al Safa",
      hotelMakkahStars: 4,
      hotelMadinah: "Rua International",
      hotelMadinahStars: 3,
      airline: "Garuda Indonesia",
      flightRoute: "PKY-JAKARTA-JEDDAH",
      guide: "Ustadz Malik Ashari",
      features: [
        "Tiket Pesawat PP",
        "Visa Umroh",
        "Perlengkapan Umroh",
        "City Tour Makkah & Madinah",
        "Handling Jakarta & Saudi",
        "TL & Mutowwif",
        "Hotel & Makan 3x sehari",
        "Air Zam-Zam 5 lt / Jama'ah",
        "Manasik & Free Lounge",
        "Albaik Chicken"
      ],
      freebies: [
        "Kereta Cepat Haramain Madinah - Makkah",
        "Percetakan Al Qur'an",
        "Jabal Uhud, Jabal Maghnet, Jabal Tsur",
        "Kebun Kurma",
        "Masjid Quba",
        "City Tour Thoif",
        "Makanan Timur Tengah",
        "Kereta Gantung (Thoif)",
        "Jabal Rahmah",
        "Musium Wahyu",
        "Raudhoh"
      ],
      color: "from-purple-500 to-indigo-600"
    }
  ]

  const renderStars = (count) => {
    return Array.from({ length: count }, (_, i) => (
      <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
    ))
  }

  return (
    <section id="packages" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Pilih Paket Umroh Anda
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Berbagai pilihan paket umroh dengan fasilitas lengkap dan harga terjangkau
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 ${
                pkg.highlight ? 'ring-4 ring-gold-400 md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Header with gradient */}
              <div className={`bg-gradient-to-r ${pkg.color} text-white p-6`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{pkg.title}</h3>
                    <p className="text-white/90 text-sm">{pkg.subtitle}</p>
                  </div>
                  {pkg.highlight && (
                    <span className="bg-gold-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                      POPULER
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-extrabold">IDR {pkg.price}</span>
                  {pkg.dp && (
                    <div className="mt-2 text-sm">
                      <span className="opacity-90">DP: </span>
                      <span className="font-bold">IDR {pkg.dp}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Dates & Duration */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-semibold">{pkg.duration}</p>
                      {Array.isArray(pkg.dates) ? (
                        <div className="text-sm text-gray-600 mt-1">
                          <p className="font-medium mb-1">{pkg.period}</p>
                          <div className="flex flex-wrap gap-1">
                            {pkg.dates.map((date, i) => (
                              <span key={i} className="bg-blue-50 px-2 py-1 rounded text-xs">
                                {date}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600">{pkg.dates}</p>
                      )}
                      {pkg.hijri && (
                        <p className="text-sm text-gray-600">({pkg.hijri})</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-5 h-5 text-green-500" />
                    <span className="text-sm">{pkg.departure}</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <Plane className="w-5 h-5 text-purple-500" />
                    <div>
                      <span className="font-semibold">{pkg.airline}</span>
                      {pkg.flightRoute && (
                        <p className="text-xs text-gray-600 mt-1">{pkg.flightRoute}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Hotels */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-start gap-2">
                    <Hotel className="w-5 h-5 text-gold-500 mt-1" />
                    <div className="flex-1">
                      <div className="mb-2">
                        <p className="text-sm font-semibold text-gray-700">Makkah</p>
                        <div className="flex items-center gap-1 mt-1">
                          {renderStars(pkg.hotelMakkahStars)}
                          <span className="text-sm text-gray-600 ml-2">{pkg.hotelMakkah}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Madinah</p>
                        <div className="flex items-center gap-1 mt-1">
                          {renderStars(pkg.hotelMadinahStars)}
                          <span className="text-sm text-gray-600 ml-2">{pkg.hotelMadinah}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Guide */}
                {pkg.guide && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Pembimbing:</p>
                    <p className="font-semibold text-gray-900">{pkg.guide}</p>
                  </div>
                )}

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Termasuk:</h4>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Freebies for Premium Package */}
                {pkg.freebies && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Train className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-purple-900">Free Spesial:</h4>
                    </div>
                    <ul className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                      {pkg.freebies.map((item, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <CheckCircle className="w-3 h-3 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA Button */}
                <a
                  href="https://wa.me/6285249209213?text=Halo,%20saya%20tertarik%20dengan%20paket%20Umroh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-green-500 hover:bg-green-600 text-white text-center py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Pesan Sekarang
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages

