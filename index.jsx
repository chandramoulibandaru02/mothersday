import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

// Image imports
const images = [
  '/WhatsApp Image 2026-05-09 at 8.31.15 PM.jpeg',
  '/WhatsApp Image 2026-05-09 at 8.31.16 PM.jpeg',
  '/WhatsApp Image 2026-05-09 at 8.42.24 PM.jpeg',
  '/WhatsApp Image 2026-05-09 at 8.31.18 PM.jpeg',
];

// Floating Hearts Component
const FloatingHearts = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            y: window.innerHeight,
            x: Math.random() * window.innerWidth
          }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            y: -100,
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeIn"
          }}
          className="absolute text-rose-400"
        >
          <Heart size={20 + Math.random() * 20} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

// Sparkles Component
const Sparkles2 = ({ children }) => {
  return (
    <div className="relative">
      {children}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-yellow-300 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: Math.random() * 1,
          }}
        />
      ))}
    </div>
  );
};

export default function MothersDayTribute() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioContextRef = React.useRef(null);

  const playMelody = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    audioContextRef.current = audioContext;

    // Simple happy melody
    const notes = [
      { freq: 523.25, duration: 0.3 }, // C5
      { freq: 659.25, duration: 0.3 }, // E5
      { freq: 783.99, duration: 0.3 }, // G5
      { freq: 523.25, duration: 0.4 }, // C5
      { freq: 659.25, duration: 0.3 }, // E5
      { freq: 783.99, duration: 0.3 }, // G5
      { freq: 880.00, duration: 0.5 }, // A5
    ];

    let currentTime = audioContext.currentTime;

    notes.forEach(({ freq, duration }) => {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      
      osc.frequency.value = freq;
      osc.type = 'sine';
      
      gain.gain.setValueAtTime(0.3, currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, currentTime + duration);
      
      osc.connect(gain);
      gain.connect(audioContext.destination);
      
      osc.start(currentTime);
      osc.stop(currentTime + duration);
      
      currentTime += duration + 0.1;
    });
  };

  const handleSurprise = () => {
    setIsAudioPlaying(!isAudioPlaying);
    
    if (!isAudioPlaying) {
      playMelody();
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#FFB6C1', '#FF69B4', '#FFD700', '#FF1493', '#FF69B4'],
        gravity: 0.8,
        scalar: 1.2
      });
      
      // Auto stop after melody finishes
      setTimeout(() => {
        setIsAudioPlaying(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-purple-50 overflow-hidden">
      {/* Floating Hearts Background */}
      <FloatingHearts />

      {/* Header Section */}
      <motion.section 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 pt-12 pb-16 text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block mb-6"
        >
          <Heart className="w-16 h-16 text-rose-500" fill="currentColor" />
        </motion.div>

        <Sparkles2>
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent mb-4">
            Happy Mother's Day
          </h1>
        </Sparkles2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-2xl md:text-3xl text-rose-600 font-semibold mb-2"
        >
          అమ్మకు మాతృదినోత్సవ శుభాకాంక్షలు
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="text-lg text-purple-600"
        >
          మీరు మా జీవితంలో సూర్యుడిలా ఉన్నారు
        </motion.p>
      </motion.section>

      {/* Photo Gallery with Animations */}
      <section className="relative z-10 py-16 px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-center mb-12 text-purple-900"
        >
          ✨ Our Precious Memories ✨
        </motion.h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl h-80 bg-white">
                <motion.img
                  src={img}
                  alt={`Memory ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  style={{
                    objectPosition: (idx === 2 || idx === 3) ? '0% 30%' : '50% 50%'
                  }}
                  whileHover={{ scale: 1.1 }}
                />
                
                {/* Overlay with message */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-white text-center"
                  >
                    <Heart className="w-10 h-10 mx-auto mb-3" fill="white" />
                    <p className="text-lg font-bold">Forever Grateful</p>
                  </motion.div>
                </motion.div>

                {/* Glowing border effect */}
                <motion.div
                  animate={{ 
                    boxShadow: [
                      '0 0 0px rgba(236, 72, 153, 0)',
                      '0 0 20px rgba(236, 72, 153, 0.5)',
                      '0 0 0px rgba(236, 72, 153, 0)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                />
              </div>

              {/* Heart particles on hover */}
              <motion.div className="absolute -top-2 right-0">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    animate={{ y: -20 - i * 10 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="text-rose-400"
                  >
                    <Heart size={16} fill="currentColor" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Appreciation Section */}
      <section className="relative z-10 py-16 px-6 bg-gradient-to-r from-rose-100/50 to-purple-100/50 backdrop-blur-md my-12 rounded-3xl max-w-4xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-8 text-purple-900">
          Why You're Special 💝
        </h3>
        
        <div className="space-y-4">
          {[
            "మీ నిస్సన్న ప్రేమ - Your endless love",
            "మీ బలమైన మనస్సు - Your strong spirit",
            "మీ తపన గల భక్తి - Your selfless care",
            "మీ మధుర చిరునవ్వు - Your beautiful smile",
          ].map((text, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ x: 10 }}
              className="flex items-center gap-4 p-4 bg-white/60 rounded-xl backdrop-blur-sm hover:bg-white/80 transition-all"
            >
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 }}
                className="text-rose-500"
              >
                <Heart size={24} fill="currentColor" />
              </motion.div>
              <p className="text-lg text-purple-900 font-semibold">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Surprise Button */}
      <div className="relative z-10 flex justify-center pb-20">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSurprise}
          className="relative px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xl font-bold rounded-full shadow-2xl hover:shadow-rose-400/50 hover:shadow-2xl transition-all"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 opacity-50 blur-lg"
          />
          <motion.div
            className="relative flex items-center gap-2"
            animate={{ scale: isAudioPlaying ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 0.6, repeat: isAudioPlaying ? Infinity : 0 }}
          >
            <Sparkles className="w-6 h-6" />
            {isAudioPlaying ? 'Playing... 🎵' : 'Surprise Me! ✨'}
          </motion.div>
        </motion.button>
      </div>

      {/* Full Screen Image Modal */}
      

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 text-purple-700 font-semibold">
        <motion.p
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          With all our love and gratitude 💖
        </motion.p>
      </footer>
    </div>
  );
}