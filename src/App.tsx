import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useAnimation, useSpring, useMotionValue } from "framer-motion";
import successPhoto1 from "./assets/IMG_1044.jpeg";
import successPhoto2 from "./assets/IMG_7749.jpeg";
import successPhoto3 from "./assets/IMG_8421.jpeg";

const FloatingHeart = ({ delay }: { delay: number }) => {
  const size = 16 + Math.random() * 24;
  return (
    <motion.div
      initial={{ y: "110vh", x: Math.random() * 100 + "vw", opacity: 0, scale: 0.5 }}
      animate={{ 
        y: "-10vh", 
        opacity: [0, 0.4, 0],
        scale: [0.5, 1, 0.5],
        rotate: [0, 45, -45, 0]
      }}
      transition={{ 
        duration: 15 + Math.random() * 10, 
        repeat: Infinity, 
        delay,
        ease: "linear"
      }}
      style={{ fontSize: size }}
      className="fixed pointer-events-none text-rose-200/20 z-0"
    >
      ❤️
    </motion.div>
  );
};

const GrainOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay">
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <filter id="noiseFilter">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noiseFilter)" />
    </svg>
  </div>
);

const successPhotos = [successPhoto1, successPhoto2, successPhoto3];

export default function App() {
  const [step, setStep] = useState<"intro" | "question" | "success">("intro");
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [successPhotoIndex, setSuccessPhotoIndex] = useState(0);
  const controls = useAnimation();
  
  // Magnetic effect for Yes button
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const moveNoButton = () => {
    // Limit movement range based on screen size
    const range = window.innerWidth < 640 ? 150 : 350;
    const x = (Math.random() - 0.5) * range;
    const y = (Math.random() - 0.5) * range;
    setNoButtonPos({ x, y });
    setYesButtonSize(prev => Math.min(prev + 0.12, 2.5));
  };

  useEffect(() => {
    controls.start({
      y: [0, -12, 0],
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
    });
  }, [controls]);

  useEffect(() => {
    if (step !== "success") {
      return;
    }

    setSuccessPhotoIndex(0);

    if (successPhotos.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setSuccessPhotoIndex((prev) => (prev + 1) % successPhotos.length);
    }, 6000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [step]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#faf9f6] p-4 sm:p-6 overflow-hidden font-sans selection:bg-rose-100 selection:text-rose-600">
      <GrainOverlay />
      {/* Background Elements */}
      <div className="fixed inset-0 z-0">
        {[...Array(15)].map((_, i) => (
          <FloatingHeart key={i} delay={i * 2} />
        ))}
        <div className="absolute top-[-15%] left-[-10%] w-[60%] h-[60%] bg-rose-100/40 blur-[100px] sm:blur-[140px] rounded-full" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-orange-50/40 blur-[100px] sm:blur-[140px] rounded-full" />
      </div>
      <AnimatePresence mode="wait">
        {step === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02, filter: "blur(12px)" }}
            onClick={() => setStep("question")}
            className="relative z-10 bg-white/30 backdrop-blur-2xl p-8 sm:p-14 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] text-center cursor-pointer max-w-md w-full border border-white/70 group"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.08, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="mb-6 sm:mb-10 text-6xl sm:text-8xl drop-shadow-xl"
            >
              💌
            </motion.div>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-800 mb-4 sm:mb-6 tracking-tight leading-[1.1]">
              Hi hayatii ❤️ I have something to tell you
            </h1>
            <p className="text-slate-400 text-lg sm:text-xl font-medium mb-8 sm:mb-12 group-hover:text-rose-400 transition-colors duration-500">
              Tap anywhere to open
            </p>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="text-4xl opacity-30"
            >
              👆
            </motion.div>
          </motion.div>
        )}

        {step === "question" && (
          <motion.div
            key="question"
            initial={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -40 }}
            className="relative z-10 bg-white/50 backdrop-blur-3xl p-8 sm:p-14 rounded-[3rem] sm:rounded-[4rem] shadow-[0_50px_120px_-30px_rgba(0,0,0,0.08)] text-center max-w-md w-full border border-white/80"
          >
            <motion.div
              animate={controls}
              className="relative mb-8 sm:mb-12"
            >
              <div className="absolute inset-0 bg-rose-200/20 blur-[60px] sm:blur-[80px] rounded-full scale-150" />
              <img 
                src="https://public.youware.com/image/67ebef36-3a05-4300-87f1-da166c56c57b/l0702rk4rt.gif" 
                alt="Cute cat" 
                className="relative w-48 h-48 sm:w-64 sm:h-64 mx-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
              />
            </motion.div>

            <div className="space-y-3 sm:space-y-4 mb-10 sm:mb-14">
              <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight leading-tight"
              >
                Will you be my Valentine? 🥺👉👈
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-slate-400 text-lg sm:text-xl font-medium"
              >
                I promise to make you very happy ❤️
              </motion.p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
              <motion.div
                style={{ x: springX, y: springY, scale: yesButtonSize }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="w-full sm:w-auto"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep("success")}
                  className="w-full sm:w-auto bg-gradient-to-br from-rose-400 to-rose-600 text-white px-10 sm:px-14 py-4 sm:py-6 rounded-full text-xl sm:text-2xl font-bold shadow-[0_20px_40px_-10px_rgba(244,63,94,0.4)] hover:shadow-[0_25px_50px_-10px_rgba(244,63,94,0.5)] transition-all z-20 whitespace-nowrap"
                >
                  Yes 🥰
                </motion.button>
              </motion.div>

              <motion.button
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="w-full sm:w-auto bg-slate-50 text-slate-300 px-10 sm:px-12 py-4 sm:py-6 rounded-full text-xl sm:text-2xl font-bold hover:bg-slate-100 transition-colors whitespace-nowrap border border-slate-100/50"
              >
                No 🙄
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9, filter: "blur(25px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            className="relative z-10 bg-white/60 backdrop-blur-3xl p-8 sm:p-16 rounded-[3rem] sm:rounded-[5rem] shadow-[0_60px_150px_-40px_rgba(0,0,0,0.12)] text-center max-w-3xl w-full border border-white/90"
          >
            <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 text-center lg:text-left">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring", damping: 12 }}
                className="relative flex-shrink-0"
              >
                <div className="absolute inset-0 bg-rose-300/10 blur-[80px] rounded-full" />
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border-4 sm:border-8 border-white rotate-[-2deg]">
                  <img
                    src={successPhotos[successPhotoIndex]}
                    alt="Us together"
                    className="h-full w-full object-cover object-[72%_72%] scale-[1.12]"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", damping: 12 }}
                className="flex-1"
              >
                <h2 className="text-4xl sm:text-6xl font-black text-slate-800 mb-4 sm:mb-8 tracking-tighter leading-none">
                  Yesssss! ❤️✨
                </h2>
                <p className="text-slate-500 text-xl sm:text-2xl leading-relaxed font-medium italic">
                  "Thank you for filling my days with joy and being there when I'm going thru it. There's no one in the world I'd rather be with than you. I love you so much! 😊❤️"
                </p>
              </motion.div>
            </div>
            
            <div className="mt-10 sm:mt-16 flex flex-wrap justify-center gap-4 sm:gap-8">
              {[...Array(6)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{ 
                    y: [0, -30, 0],
                    scale: [1, 1.6, 1],
                    rotate: [0, 25, -25, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 3.5, 
                    delay: i * 0.15,
                    ease: "easeInOut"
                  }}
                  className="text-3xl sm:text-5xl drop-shadow-2xl"
                >
                  ❤️
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
