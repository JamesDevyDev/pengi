'use client'

import { useEffect, useState } from 'react';
import { ImageUp, ImageDown } from 'lucide-react';

export default function PengiLegend() {
  const [mounted, setMounted] = useState(false);
  const [glowIntensity, setGlowIntensity] = useState(0);
  const [stars, setStars] = useState<Array<{ left: number; top: number; delay: number; duration: number }>>([]);
  const [imageSize, setImageSize] = useState(40); // Size in rem units (w-40 = 10rem)

  useEffect(() => {
    setMounted(true);
    // Generate stars only on client side
    setStars([...Array(50)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 3
    })));

    const interval = setInterval(() => {
      setGlowIntensity(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const glowOpacity = 0.3 + Math.sin(glowIntensity * 0.0628) * 0.2;

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-indigo-950 flex items-center justify-center p-4 overflow-hidden relative">

      {/* Zoom control */}
      <div className='fixed bottom-[5%] right-[25px] z-10'>
        <div className="flex flex-col items-center justify-center gap-2">

          {/* Bigger */}
          <button
            onClick={() => setImageSize(prev => Math.min(prev + 10, 200))}
            className="cursor-pointer w-[50px] h-[50px] bg-gray-400/50 flex items-center justify-center rounded-md"
          >
            <ImageUp />
          </button>

          {/* Smaller */}
          <button
            onClick={() => setImageSize(prev => Math.max(prev - 10, 40))}
            className="cursor-pointer w-[50px] h-[50px] bg-gray-400/50 flex items-center justify-center rounded-md"
          >
            <ImageDown />
          </button>


        </div>
      </div>


      {/* Animated starfield */}
      <div className="absolute inset-0 opacity-40">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`
            }}
          />
        ))}
      </div>

      {/* Aurora effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 blur-3xl animate-pulse"
          style={{ animationDuration: '8s' }} />
      </div>

      {/* Main tablet container */}
      <div className={`relative max-w-4xl w-full transition-all duration-2000 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Outer glow */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-cyan-400 via-blue-400 to-purple-400 rounded-3xl blur-2xl"
          style={{ opacity: glowOpacity }}
        />

        {/* Stone tablet */}
        <div className="relative bg-gradient-to-b from-slate-800 via-slate-700 to-slate-800 rounded-3xl shadow-2xl border-4 border-slate-600">
          {/* Frost texture overlay */}
          <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white via-transparent to-cyan-200" />



          {/* Content */}
          <div className="relative px-8 sm:px-12 md:px-16 py-20 space-y-8">
            {/* Title */}
            <div className="text-center space-y-4 mb-12">
              {/* Picture Placeholder */}
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-purple-400 rounded-full blur-xl opacity-50 animate-pulse" />
                  <div
                    className="relative bg-gradient-to-br from-slate-700 to-slate-800 rounded-full border-4 border-cyan-400/50 flex items-center justify-center shadow-2xl transition-all duration-500"
                    style={{ width: `${imageSize * 0.25}rem`, height: `${imageSize * 0.25}rem` }}
                  >
                    <img src='/assets/pengi.png' className='scale-150' />
                  </div>
                </div>
              </div>

              <div className="flex justify-center items-center gap-4 mb-4">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-400 z-20" />
                <span className="text-2xl animate-pulse">✦</span>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-cyan-400 z-20" />
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200 tracking-wider drop-shadow-lg">
                The Legend of <span className='font-bold text-blue-300'>Pengi</span>
              </h1>

              <div className="flex justify-center items-center gap-2">
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20" />
                <span className="text-cyan-300 text-xs tracking-widest uppercase opacity-70">
                  Ancient Winter Chronicle
                </span>
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20" />
              </div>
            </div>

            {/* Legend text */}
            <div className="space-y-6 text-slate-200 leading-relaxed ">
              <p className="text-lg sm:text-xl font-serif text-center text-cyan-100 italic drop-shadow-lg">
                Some say <span className='font-bold text-blue-300'>Pengi</span> was never just a stuffed toy he was born from a wish whispered into winter.
              </p>

              <p className="relative text-base sm:text-lg font-serif text-slate-300 leading-loose text-center">
                On the coldest night of the season, a tiny penguin with a warm heart appeared,
                carrying a quiet kind of magic the kind that holds all the love a person can’t always speak aloud.
              </p>

              <p className="relative text-base sm:text-lg font-serif text-slate-300 leading-loose text-center">
                They say that whoever receives <span className='font-bold text-blue-300'>Pengi</span> must be someone extraordinary,
                someone who deserves warmth, comfort, and a love that lingers even when the world grows cold.
              </p>

              <p className="relative text-base sm:text-lg font-serif text-slate-300 leading-loose text-center">
                And now, <span className='font-bold text-blue-300'>Pengi</span> belongs to <span className='font-bold text-purple-500'>Bianca</span>.
                Like all enchanted creatures of winter, he chooses only one heart guard.
                From this moment on, he will rest beside her on quiet evenings, watch over her dreams,
                and stay close on the days when everything feels a little too heavy.
              </p>

              <div className="py-6 flex justify-center">
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
              </div>

              <p className="text-xl sm:text-xl font-serif text-center leading-loose text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-purple-200 to-cyan-200">
                I didn’t give you <span className='font-bold text-blue-300'>Pengi</span> merely as a gift… but as a piece of my heart.
              </p>

              <p className="text-lg sm:text-xl font-serif text-center leading-loose text-purple-100 italic drop-shadow-lg">
                And whenever you hold him close, it’s me quietly, gently holding you too.
              </p>

              <p className="text-lg sm:text-xl font-serif text-center leading-loose text-purple-100 italic drop-shadow-lg pt-16">
                From <span className='font-bold text-blue-500'>James</span> to <span className='font-bold text-purple-500'>Bianca</span>. 💜<br />12/19/2025
              </p>
            </div>


            {/* Bottom decoration */}
            <div className="pt-8 flex justify-center items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
              <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" style={{ animationDelay: '0.6s' }} />
            </div>
          </div>

          {/* Magical shimmer effect */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)`,
              backgroundSize: '200% 200%',
              animation: 'shimmer 8s infinite'
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0%, 100% { background-position: 200% 200%; }
          50% { background-position: -100% -100%; }
        }
      `}</style>
    </div>
  );
}