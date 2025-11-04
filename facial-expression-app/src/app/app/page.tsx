'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

interface ConfidenceDict {
    [key: string]: number
}

export default function AppPage() {
    const videoRef = useRef<HTMLVideoElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [isRunning, setIsRunning] = useState(false)
    const [emotion, setEmotion] = useState<string | null>(null)
    const [confidence, setConfidence] = useState<ConfidenceDict>({})
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    useEffect(() => {
        if (isRunning) {
            startCamera()
        } else {
            stopCamera()
        }

        return () => {
            if (!isRunning) {
                stopCamera()
            }
        }
    }, [isRunning])

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }
            })
            if (videoRef.current) {
                videoRef.current.srcObject = stream
            }
            detectEmotion()
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'Unknown error'
            setError('Tidak bisa mengakses kamera: ' + errorMsg)
        }
    }

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
            tracks.forEach(track => track.stop())
        }
    }

    const detectEmotion = async () => {
        if (!videoRef.current || !canvasRef.current) return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const video = videoRef.current

        const analyze = async () => {
            if (video.readyState === video.HAVE_ENOUGH_DATA && ctx) {
                canvas.width = video.videoWidth
                canvas.height = video.videoHeight
                ctx.drawImage(video, 0, 0)

                const imageData = canvas.toDataURL('image/jpeg')
                setLoading(true)

                try {
                    const res = await fetch('http://localhost:5000/detect-emotion', {
                        method: 'POST',
                        headers: { 
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        mode: 'cors',
                        body: JSON.stringify({ image: imageData })
                    })

                    if (!res.ok) {
                        throw new Error(`HTTP error! status: ${res.status}`)
                    }

                    const data = await res.json()
                    
                    if (data.face_detected && data.emotion) {
                        setEmotion(data.emotion)
                        setConfidence(data.confidence || {})
                        setError('') // Clear error on success
                    } else {
                        setEmotion(null)
                        setConfidence({})
                    }
                } catch (err) {
                    console.error('Error:', err)
                    setError('Tidak bisa terhubung ke backend. Pastikan server Flask berjalan di http://localhost:5000')
                }
                setLoading(false)
            }

            if (isRunning) {
                setTimeout(analyze, 500)
            }
        }

        analyze()
    }

    const emotionEmojis: Record<string, string> = {
        'happy': '😊', 'sad': '😢', 'angry': '😠', 'surprised': '😲', 'surprise': '😲',
        'fear': '😟', 'neutral': '😐', 'disgust': '🤢', 'bored': '😑'
    }

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />
                <div 
                    className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5"
                    style={{
                        transform: `translate(${mousePosition.x / 50}px, ${mousePosition.y / 50}px)`
                    }}
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-12 animate-fade-in-down">
                    <Link href="/">
                        <h1 className="text-3xl font-bold flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
                            <span className="text-4xl">😊</span>
                            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                FaceEmotion
                            </span>
                        </h1>
                    </Link>
                    <Link href="/">
                        <button className="group relative px-6 py-2 rounded-lg overflow-hidden transition-all duration-300 hover:scale-105">
                            <div className="absolute inset-0 bg-white/10 border border-white/20 group-hover:bg-white/20 transition-colors" />
                            <span className="relative z-10 font-semibold flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Kembali
                            </span>
                        </button>
                    </Link>
                </div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-8 mb-8">
                    {/* Video Feed */}
                    <div className="group bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all duration-300 animate-fade-in-left">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="text-3xl">📷</div>
                            <h2 className="text-2xl font-bold">Kamera Real-Time</h2>
                            {isRunning && (
                                <span className="flex items-center gap-2 text-sm text-green-400 ml-auto">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                    Live
                                </span>
                            )}
                        </div>

                        <div className="relative bg-black rounded-xl overflow-hidden mb-6 border border-white/10">
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                className="w-full h-96 object-cover"
                            />
                            <canvas ref={canvasRef} className="hidden" />
                            
                            {/* Scanning Effect Overlay */}
                            {isRunning && (
                                <div className="absolute inset-0 pointer-events-none">
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scan" />
                                </div>
                            )}

                            {/* Corner Decorations */}
                            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-white/30"></div>
                            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-white/30"></div>
                            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-white/30"></div>
                            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-white/30"></div>
                        </div>

                        <button
                            onClick={() => setIsRunning(!isRunning)}
                            className={`group relative w-full py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 ${
                                isRunning ? 'hover:shadow-lg hover:shadow-red-500/20' : 'hover:shadow-lg hover:shadow-green-500/20'
                            }`}
                        >
                            <div className={`absolute inset-0 ${isRunning ? 'bg-red-500' : 'bg-white'} transition-colors`} />
                            <span className={`relative z-10 flex items-center justify-center gap-3 ${isRunning ? 'text-white' : 'text-black'}`}>
                                {isRunning ? (
                                    <>
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                            <rect x="6" y="4" width="4" height="16" />
                                            <rect x="14" y="4" width="4" height="16" />
                                        </svg>
                                        Stop Deteksi
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z" />
                                        </svg>
                                        Mulai Deteksi
                                    </>
                                )}
                            </span>
                        </button>

                        {error && (
                            <div className="mt-4 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-300 animate-fade-in-up">
                                <div className="flex items-start gap-3">
                                    <span className="text-2xl">⚠️</span>
                                    <span>{error}</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Results */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all duration-300 animate-fade-in-right">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="text-3xl">📊</div>
                            <h2 className="text-2xl font-bold">Hasil Analisis</h2>
                            {loading && (
                                <div className="ml-auto">
                                    <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                </div>
                            )}
                        </div>

                        {emotion ? (
                            <div className="space-y-6 animate-fade-in-up">
                                {/* Main Result Card */}
                                <div className="relative bg-white text-black rounded-2xl p-8 text-center overflow-hidden group hover:scale-105 transition-transform duration-300">
                                    {/* Background Pattern */}
                                    <div className="absolute inset-0 opacity-5">
                                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:2rem_2rem]" />
                                    </div>
                                    
                                    <div className="relative z-10">
                                        <div className="text-7xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                            {emotionEmojis[emotion.toLowerCase()] || '😐'}
                                        </div>
                                        <h3 className="text-4xl font-black mb-2 uppercase tracking-wide">
                                            {emotion}
                                        </h3>
                                        <p className="text-gray-600 font-semibold">Emosi yang Terdeteksi</p>
                                    </div>

                                    {/* Corner Accents */}
                                    <div className="absolute top-0 right-0 w-20 h-20 border-t-4 border-r-4 border-black/10 rounded-tr-2xl"></div>
                                    <div className="absolute bottom-0 left-0 w-20 h-20 border-b-4 border-l-4 border-black/10 rounded-bl-2xl"></div>
                                </div>

                                {/* Confidence Bars */}
                                <div className="space-y-4">
                                    <h4 className="text-lg font-bold flex items-center gap-2">
                                        <span>🎯</span>
                                        Tingkat Keyakinan
                                    </h4>
                                    {Object.entries(confidence)
                                        .sort((a, b) => (b[1] as number) - (a[1] as number))
                                        .map(([emo, conf], index) => (
                                        <div 
                                            key={emo}
                                            className="group animate-fade-in-left"
                                            style={{ animationDelay: `${index * 50}ms` }}
                                        >
                                            <div className="flex justify-between text-sm mb-2">
                                                <span className="capitalize font-semibold flex items-center gap-2">
                                                    <span className="text-lg">{emotionEmojis[emo.toLowerCase()]}</span>
                                                    {emo}
                                                </span>
                                                <span className="font-bold text-white/80">
                                                    {((conf as number) * 100).toFixed(1)}%
                                                </span>
                                            </div>
                                            <div className="relative w-full bg-white/10 rounded-full h-3 overflow-hidden">
                                                <div
                                                    className="absolute inset-0 bg-white rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:shadow-white/20"
                                                    style={{ 
                                                        width: `${(conf as number) * 100}%`,
                                                        transitionDelay: `${index * 50}ms`
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-white">
                                            {Math.max(...Object.values(confidence).map(v => v * 100)).toFixed(0)}%
                                        </div>
                                        <div className="text-xs text-gray-400 uppercase tracking-wide">Akurasi Tertinggi</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-white">
                                            {Object.keys(confidence).length}
                                        </div>
                                        <div className="text-xs text-gray-400 uppercase tracking-wide">Emosi Terdeteksi</div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-[600px] text-gray-400">
                                <div className="text-center animate-fade-in">
                                    <div className="text-6xl mb-6 animate-float">📹</div>
                                    <p className="text-lg font-semibold mb-2">Belum Ada Data</p>
                                    <p className="text-sm text-gray-500">Mulai deteksi untuk melihat hasil analisis</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Info */}
                <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 hover:border-white/20 transition-all duration-300 animate-fade-in-up">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="text-3xl">💡</div>
                        <h3 className="text-2xl font-bold">Tips Penggunaan</h3>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { icon: '☀️', text: 'Pastikan pencahayaan cukup untuk hasil terbaik' },
                            { icon: '🎯', text: 'Posisikan wajah Anda di tengah kamera' },
                            { icon: '💡', text: 'Hindari cahaya yang terlalu terang di belakang' },
                            { icon: '⏱️', text: 'Biarkan aplikasi menganalisis selama beberapa detik' }
                        ].map((tip, i) => (
                            <div 
                                key={i}
                                className="group flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 cursor-default"
                            >
                                <div className="text-3xl group-hover:scale-110 transition-transform">
                                    {tip.icon}
                                </div>
                                <p className="text-gray-300 group-hover:text-white transition-colors leading-relaxed">
                                    {tip.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}