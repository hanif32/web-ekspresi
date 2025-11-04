'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function LandingPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div 
          className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5"
          style={{
            transform: `translate(${mousePosition.x / 50}px, ${mousePosition.y / 50}px)`
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
            <span className="text-4xl animate-bounce">😊</span>
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              FaceEmotion
            </span>
          </h1>
          <Link href="/app">
            <button className="group relative px-6 py-2 rounded-lg overflow-hidden transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-white transition-transform duration-300 group-hover:scale-110" />
              <span className="relative z-10 text-black font-semibold">Mulai Deteksi →</span>
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-32 text-center">
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 border-2 border-white/20 rounded-full animate-float" />
        <div className="absolute bottom-20 right-10 w-32 h-32 border-2 border-white/10 rounded-full animate-float-delayed" />
        
        <div 
          className="inline-block mb-6 animate-fade-in-down"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`
          }}
        >
          <span className="inline-block px-6 py-2 border border-white/20 rounded-full text-sm font-medium backdrop-blur-sm hover:border-white/40 transition-colors">
            ✨ Powered by AI & Machine Learning
          </span>
        </div>

        <h2 className="text-6xl md:text-8xl font-black mb-8 animate-fade-in leading-tight">
          <span className="block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent animate-gradient">
            Deteksi Ekspresi
          </span>
          <span className="block mt-2">
            Wajah dengan{' '}
            <span className="inline-block hover:scale-110 transition-transform cursor-default">AI</span>
          </span>
        </h2>

        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in-up leading-relaxed">
          Teknologi machine learning canggih yang dapat mengenali emosi Anda secara 
          <span className="text-white font-semibold"> real-time </span> 
          melalui kamera
        </p>

        <Link href="/app">
          <button className="group relative px-12 py-5 rounded-xl text-lg font-bold overflow-hidden transition-all duration-300 hover:scale-105 animate-fade-in-up">
            <div className="absolute inset-0 bg-white" />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 text-black flex items-center gap-3">
              🚀 Coba Sekarang
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </Link>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in-up">
          {[
            { number: '7+', label: 'Emosi Terdeteksi' },
            { number: '95%', label: 'Akurasi' },
            { number: '<1s', label: 'Waktu Proses' }
          ].map((stat, i) => (
            <div key={i} className="group cursor-default">
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">{stat.number}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h3 className="text-5xl font-black mb-4 inline-block hover:scale-105 transition-transform cursor-default">
            ✨ Fitur Unggulan
          </h3>
          <div className="h-1 w-24 bg-white mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: '📷',
              title: 'Real-Time Detection',
              desc: 'Deteksi ekspresi wajah secara langsung melalui kamera dengan hasil instan',
              delay: '0ms'
            },
            {
              icon: '🤖',
              title: 'AI Powered',
              desc: 'Menggunakan deep learning untuk akurasi tinggi dalam mengenali emosi',
              delay: '100ms'
            },
            {
              icon: '⚡',
              title: 'Cepat & Akurat',
              desc: 'Proses analisis super cepat dengan tingkat akurasi hingga 95%',
              delay: '200ms'
            }
          ].map((feature, i) => (
            <div 
              key={i}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:-translate-y-2 cursor-pointer animate-fade-in-up"
              style={{ animationDelay: feature.delay }}
            >
              {/* Hover Effect Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              
              <div className="relative z-10">
                <div className="text-6xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                  {feature.title}
                </h4>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {feature.desc}
                </p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-white/20 rounded-tr-2xl group-hover:border-white/40 transition-colors" />
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h3 className="text-5xl font-black mb-4 inline-block hover:scale-105 transition-transform cursor-default">
            🔍 Cara Kerja
          </h3>
          <div className="h-1 w-24 bg-white mx-auto rounded-full" />
        </div>

        <div className="space-y-8">
          {[
            {
              num: '1',
              title: 'Akses Kamera',
              desc: 'Aplikasi meminta akses ke kamera perangkat Anda untuk menangkap video real-time',
              delay: '0ms'
            },
            {
              num: '2',
              title: 'Deteksi Wajah',
              desc: 'Model AI mendeteksi posisi dan karakteristik wajah Anda dalam setiap frame',
              delay: '100ms'
            },
            {
              num: '3',
              title: 'Analisis Ekspresi',
              desc: 'Backend menganalisis pola wajah untuk menentukan jenis emosi yang sedang ditampilkan',
              delay: '200ms'
            },
            {
              num: '4',
              title: 'Hasil Real-Time',
              desc: 'Hasil deteksi ditampilkan langsung di layar dengan persentase akurasi untuk setiap emosi',
              delay: '300ms'
            }
          ].map((step, i) => (
            <div 
              key={i}
              className="group flex items-center gap-6 animate-fade-in-left"
              style={{ animationDelay: step.delay }}
            >
              {/* Number Circle */}
              <div className="relative flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center text-3xl font-black group-hover:scale-110 transition-all duration-300 relative z-10">
                  {step.num}
                </div>
                {/* Connecting Line */}
                {i < 3 && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-8 bg-white/20" />
                )}
              </div>

              {/* Content Card */}
              <div className="flex-grow bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 group-hover:border-white/30 group-hover:bg-white/10 transition-all duration-300">
                <h4 className="text-2xl font-bold mb-3 group-hover:text-white transition-colors">
                  {step.title}
                </h4>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Emotions Supported */}
      <section className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h3 className="text-5xl font-black mb-4 inline-block hover:scale-105 transition-transform cursor-default">
            😄 Emosi yang Dikenali
          </h3>
          <div className="h-1 w-24 bg-white mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { emoji: '😊', name: 'Bahagia' },
            { emoji: '😢', name: 'Sedih' },
            { emoji: '😠', name: 'Marah' },
            { emoji: '😲', name: 'Terkejut' },
            { emoji: '😟', name: 'Takut' },
            { emoji: '😐', name: 'Netral' },
            { emoji: '🤢', name: 'Jijik' }
          ].map((emotion, i) => (
            <div 
              key={i}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-white/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 text-center">
                <div className="text-6xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  {emotion.emoji}
                </div>
                <h4 className="text-lg font-bold group-hover:text-white transition-colors">
                  {emotion.name}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="inline-block bg-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/10 hover:border-white/20 transition-all duration-300 animate-fade-in-up">
            <h4 className="text-3xl font-bold mb-4">Siap Mencoba?</h4>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Mulai deteksi ekspresi wajah Anda sekarang dan rasakan pengalaman AI yang menakjubkan
            </p>
            <Link href="/app">
              <button className="group relative px-10 py-4 rounded-xl text-lg font-bold overflow-hidden transition-all duration-300 hover:scale-105">
                <div className="absolute inset-0 bg-white" />
                <span className="relative z-10 text-black flex items-center gap-3">
                  Mulai Sekarang
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 mt-32 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2 justify-center md:justify-start">
                <span className="text-3xl">😊</span>
                FaceEmotion
              </h3>
              <p className="text-gray-400 text-sm">
                Deteksi ekspresi wajah dengan AI
              </p>
            </div>

            <div className="flex gap-8">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                GitHub
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Docs
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                About
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
            <p>
              © 2024 FaceEmotion. Dibuat dengan{' '}
              <span className="text-red-500 animate-pulse">❤️</span>{' '}
              menggunakan Next.js & Python
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}