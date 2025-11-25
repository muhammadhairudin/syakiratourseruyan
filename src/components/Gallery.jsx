import React, { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [isZoomed, setIsZoomed] = useState(false)

  const posters = [
    {
      id: 1,
      title: "UMRAH I'TIKAF RAMADAN",
      description: "Paket 9 Hari - 4-12 Maret 2026",
      image: "/posters/poster-itikaf-ramadan.jpeg",
      alt: "Poster Umrah I'tikaf Ramadan"
    },
    {
      id: 2,
      title: "UMROH HEMAT",
      description: "Paket 12 Hari - Promo Regular",
      image: "/posters/poster-umroh-hemat.jpeg",
      alt: "Poster Umroh Hemat"
    },
    {
      id: 3,
      title: "UMROH AKBAR 2026 PREMIUM",
      description: "Paket Premium 12 Hari",
      image: "/posters/poster-umroh-akbar.jpeg",
      alt: "Poster Umroh Akbar 2026 Premium"
    }
  ]

  const openModal = (poster) => {
    setSelectedImage(poster)
    setIsZoomed(false)
  }

  const closeModal = () => {
    setSelectedImage(null)
    setIsZoomed(false)
  }

  // Reset scroll position saat ganti gambar
  useEffect(() => {
    if (selectedImage) {
      const imageContainer = document.querySelector('.modal-image-container')
      if (imageContainer) {
        imageContainer.scrollTop = 0
      }
    }
  }, [selectedImage])

  const nextImage = () => {
    const currentIndex = posters.findIndex(p => p.id === selectedImage.id)
    const nextIndex = (currentIndex + 1) % posters.length
    setSelectedImage(posters[nextIndex])
  }

  const prevImage = () => {
    const currentIndex = posters.findIndex(p => p.id === selectedImage.id)
    const prevIndex = (currentIndex - 1 + posters.length) % posters.length
    setSelectedImage(posters[prevIndex])
  }

  return (
    <>
      <section id="gallery" className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Poster Promosi
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Lihat detail lengkap setiap paket dalam poster promosi kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posters.map((poster) => (
              <div
                key={poster.id}
                className="group relative bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300"
                onClick={() => openModal(poster)}
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-green-100 relative overflow-hidden">
                  {/* Placeholder untuk gambar poster */}
                  <div className="absolute inset-0 flex items-center justify-center poster-placeholder">
                    <div className="text-center p-6">
                      <div className="w-20 h-20 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl font-bold text-blue-600">AIS</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{poster.title}</h3>
                      <p className="text-sm text-gray-600">{poster.description}</p>
                    </div>
                  </div>
                  
                  {/* Gambar poster */}
                  <img
                    src={poster.image}
                    alt={poster.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 hidden"
                    onLoad={(e) => {
                      e.target.classList.remove('hidden')
                      e.target.parentElement.querySelector('.poster-placeholder')?.classList.add('hidden')
                    }}
                    onError={(e) => {
                      e.target.classList.add('hidden')
                      e.target.parentElement.querySelector('.poster-placeholder')?.classList.remove('hidden')
                    }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-4">
                        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{poster.title}</h3>
                  <p className="text-sm text-gray-600">{poster.description}</p>
                  <p className="text-xs text-blue-600 mt-2 font-semibold">Klik untuk melihat detail</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal untuk menampilkan poster dalam ukuran besar */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={closeModal}
        >
          <div className="relative max-w-5xl w-full my-8">
            <div className="fixed top-4 right-4 z-50 flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setIsZoomed(!isZoomed)
                }}
                className="text-white hover:text-gray-300 transition-colors bg-black/50 rounded-full p-2 backdrop-blur-sm"
                title={isZoomed ? "Zoom Out" : "Zoom In"}
              >
                {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
              <button
                onClick={closeModal}
                className="text-white hover:text-gray-300 transition-colors bg-black/50 rounded-full p-2 backdrop-blur-sm"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
              className="fixed left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 backdrop-blur-sm transition-all z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
              className="fixed right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 backdrop-blur-sm transition-all z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div
              className="bg-white rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Container gambar yang bisa di-scroll */}
              <div className="modal-image-container bg-gradient-to-br from-blue-100 to-green-100 relative max-h-[85vh] overflow-y-auto overflow-x-auto">
                {/* Placeholder untuk gambar poster */}
                <div className="flex items-center justify-center modal-poster-placeholder min-h-[600px] p-8">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-5xl font-bold text-blue-600">AIS</span>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-3">{selectedImage.title}</h3>
                    <p className="text-lg text-gray-600">{selectedImage.description}</p>
                  </div>
                </div>
                
                {/* Gambar poster - full size, bisa di-scroll */}
                <img
                  src={selectedImage.image}
                  alt={selectedImage.alt}
                  className={`w-full h-auto object-contain hidden transition-transform duration-300 ${isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'}`}
                  style={{ minHeight: '600px' }}
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsZoomed(!isZoomed)
                  }}
                  onLoad={(e) => {
                    e.target.classList.remove('hidden')
                    e.target.parentElement.querySelector('.modal-poster-placeholder')?.classList.add('hidden')
                  }}
                  onError={(e) => {
                    e.target.classList.add('hidden')
                    e.target.parentElement.querySelector('.modal-poster-placeholder')?.classList.remove('hidden')
                  }}
                />
              </div>
              
              <div className="p-6 bg-white sticky bottom-0">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
                <p className="text-gray-600">{selectedImage.description}</p>
                <div className="mt-4 flex gap-2 items-center justify-between flex-wrap">
                  <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    {posters.findIndex(p => p.id === selectedImage.id) + 1} / {posters.length}
                  </span>
                  <div className="flex gap-4 items-center">
                    {isZoomed && (
                      <p className="text-xs text-gray-500">Klik gambar untuk zoom out</p>
                    )}
                    <p className="text-xs text-gray-500">Gulir untuk melihat gambar penuh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Gallery

