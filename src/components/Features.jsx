import React from 'react'
import { Shield, Users, Award, Heart, Clock, Globe } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Terpercaya & Berlisensi",
      description: "Perusahaan resmi dengan SK Kementerian Agama dan sertifikasi PPIU"
    },
    {
      icon: Users,
      title: "Tim Profesional",
      description: "Tour Leader dan Mutawwif berpengalaman untuk memandu perjalanan Anda"
    },
    {
      icon: Award,
      title: "Fasilitas Lengkap",
      description: "Hotel bintang, transportasi AC, visa, dan perlengkapan ibadah sudah termasuk"
    },
    {
      icon: Heart,
      title: "Pelayanan Terbaik",
      description: "Komitmen memberikan pengalaman ibadah yang nyaman dan berkesan"
    },
    {
      icon: Clock,
      title: "Jadwal Fleksibel",
      description: "Berbagai pilihan tanggal keberangkatan sesuai kebutuhan Anda"
    },
    {
      icon: Globe,
      title: "Destinasi Lengkap",
      description: "Kunjungi Makkah, Madinah, dan berbagai situs bersejarah Islam"
    }
  ]

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Mengapa Pilih Syakira Tour?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Komitmen kami memberikan pelayanan terbaik untuk perjalanan ibadah Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features

