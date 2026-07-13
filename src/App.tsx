/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Heart, 
  Calendar, 
  Clock, 
  MapPin, 
  Ticket, 
  Edit3, 
  Save, 
  Volume2, 
  VolumeX, 
  Maximize2,
  Minimize2,
  Award,
  BookOpen
} from "lucide-react";

// Floating element interface for background stars and hearts
interface FloatingElement {
  id: number;
  x: number; // horizontal percentage
  delay: number; // stagger delay
  duration: number; // animation length
  size: number; // dimension in pixels
  type: 'heart' | 'star' | 'confetti-pink' | 'confetti-gold' | 'confetti-rose';
  rotateSpeed: number;
}

export default function App() {
  // App States
  const [curtainsOpened, setCurtainsOpened] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [noBtnCount, setNoBtnCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Static ticket details with clean, non-emoji values
  const ticketDetails = {
    obra: "El Exorcista",
    fecha: "17 de julio",
    hora: "8:00 pm",
    lugar: "Teatro Libre"
  };

  // Reference for the card container to bound the "No" button movement
  const cardRef = useRef<HTMLDivElement>(null);
  // YouTube iframe reference
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Initialize background elements
  const [celebrateElements, setCelebrateElements] = useState<FloatingElement[]>([]);
  const [ambientElements, setAmbientElements] = useState<FloatingElement[]>([]);

  // Generate background sparkles for the loading stage
  useEffect(() => {
    const ambient: FloatingElement[] = [];
    for (let i = 0; i < 20; i++) {
      ambient.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 4,
        duration: Math.random() * 5 + 5,
        size: Math.random() * 8 + 4,
        type: Math.random() > 0.5 ? 'star' : 'heart',
        rotateSpeed: Math.random() * 180 - 90
      });
    }
    setAmbientElements(ambient);
  }, []);

  // Generate confetti elements on confirmation
  const triggerCelebration = () => {
    const elements: FloatingElement[] = [];
    const types: FloatingElement['type'][] = ['heart', 'star', 'confetti-pink', 'confetti-gold', 'confetti-rose'];
    for (let i = 0; i < 60; i++) {
      elements.push({
        id: i,
        x: Math.random() * 95,
        delay: Math.random() * 6, // staggered entrance
        duration: Math.random() * 5 + 4, // floating speed
        size: Math.random() * 18 + 8,
        type: types[Math.floor(Math.random() * types.length)],
        rotateSpeed: Math.random() * 360 - 180
      });
    }
    setCelebrateElements(elements);
  };

  // Trigger celebration elements when accepted state is activated
  useEffect(() => {
    if (accepted) {
      triggerCelebration();
    }
  }, [accepted]);

  // Play audio via postMessage to the YouTube embed
  const toggleMusic = () => {
    if (!iframeRef.current) return;
    const contentWindow = iframeRef.current.contentWindow;
    if (!contentWindow) return;

    if (isPlaying) {
      contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo' }), '*');
      setIsPlaying(false);
    } else {
      contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo' }), '*');
      setIsPlaying(true);
    }
  };

  const handleOpenCurtains = () => {
    setCurtainsOpened(true);
    // Auto-play ambient music on curtain open interaction
    if (iframeRef.current && iframeRef.current.contentWindow) {
      // Delay slightly for smooth transitions
      setTimeout(() => {
        if (iframeRef.current && iframeRef.current.contentWindow) {
          iframeRef.current.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo' }), '*');
          setIsPlaying(true);
        }
      }, 150);
    }
  };

  // Move the "No" button playfully when hovered or tapped
  const handleNoButtonMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (e.type === "touchstart") {
      e.preventDefault(); // Prevents triggers twice on mobile
    }

    const screenWidth = window.innerWidth;
    const maxOffset = screenWidth < 640 ? 110 : 180;
    
    // Generate a random distance from original center
    const randomX = (Math.random() - 0.5) * 2 * maxOffset;
    const randomY = (Math.random() - 0.5) * 2 * maxOffset - 30; // Tendency to jump upwards slightly

    // Make sure displacement is significant enough
    const adjustedX = Math.abs(randomX) < 40 ? (randomX > 0 ? 60 : -60) : randomX;
    const adjustedY = Math.abs(randomY) < 40 ? (randomY > 0 ? 60 : -60) : randomY;

    setNoBtnPos({ x: adjustedX, y: adjustedY });
    setNoBtnCount(prev => prev + 1);
  };

  // Accept invitation handler to trigger state
  const handleAccept = () => {
    setAccepted(true);
  };

  // Reset function to play again
  const handleReset = () => {
    setCurtainsOpened(false);
    setAccepted(false);
    setNoBtnPos({ x: 0, y: 0 });
    setNoBtnCount(0);
  };

  // Cute humorous comments based on how many times they tried to click "No" (with no emojis)
  const getNoBtnComment = () => {
    if (noBtnCount === 1) return "¡Upsi! ¿A dónde vas?";
    if (noBtnCount === 2) return "¿Intentándolo de nuevo?";
    if (noBtnCount === 3) return "¡Casi! Pero no...";
    if (noBtnCount === 4) return "El destino no lo permite";
    if (noBtnCount >= 5) return "¡Ya ríndete y di que sí!";
    return "";
  };

  return (
    <main 
      id="main-app-container"
      className="relative min-h-screen w-full bg-gradient-to-br from-[#150205] via-[#2d050a] to-[#0c0002] font-sans text-neutral-100 overflow-hidden flex flex-col items-center justify-between p-4"
    >
      {/* Background ambient radial lights simulating overhead stage spots */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] ambient-glow pointer-events-none z-0" />
      <div className="absolute -top-40 left-1/4 w-[300px] h-[300px] rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 right-1/4 w-[300px] h-[300px] rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      {/* Floating sparkles and hearts in ambient background (always visible) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {ambientElements.map((el) => (
          <motion.div
            key={`ambient-${el.id}`}
            initial={{ y: "110vh", x: `${el.x}vw`, opacity: 0, scale: 0.6 }}
            animate={{
              y: "-10vh",
              opacity: [0, 0.4, 0.4, 0],
              rotate: el.rotateSpeed,
              scale: [0.6, 1.2, 0.8]
            }}
            transition={{
              duration: el.duration,
              delay: el.delay,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute"
          >
            {el.type === 'star' ? (
              <Sparkles className="text-amber-300/25 w-4 h-4 fill-amber-300/10" />
            ) : (
              <Heart className="text-rose-500/15 w-4 h-4 fill-rose-500/5" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Ambient Sound Controller */}
      <div className="absolute top-4 right-4 z-50 flex items-center gap-2">
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, x: 15, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.95 }}
              className="bg-black/60 border border-amber-500/20 text-amber-300 text-[9px] sm:text-[11px] px-2.5 py-1.5 rounded-full backdrop-blur-md font-sans tracking-wide shadow-md flex items-center gap-1.5"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              <span>Fire on Fire (Solpulse Cover)</span>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button
          id="music-toggle-btn"
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className="p-3 rounded-full bg-black/40 border border-amber-500/30 text-amber-300 hover:bg-black/60 transition-colors backdrop-blur-md flex items-center justify-center shadow-lg"
          title={isPlaying ? "Silenciar música" : "Escuchar música"}
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
          ) : (
            <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-400" />
          )}
        </motion.button>
      </div>

      {/* Stage Curtain Layer (Intro & Curtain mechanics) */}
      <AnimatePresence>
        {!curtainsOpened && (
          <motion.div 
            id="theatrical-curtains-screen"
            exit={{ opacity: 0, transition: { delay: 0.8, duration: 0.6 } }}
            className="absolute inset-0 z-45 flex flex-col justify-between overflow-hidden"
          >
            {/* Top Valance (Bambalina) */}
            <div className="absolute top-0 left-0 right-0 h-20 md:h-28 bg-gradient-to-b from-red-950 to-red-800 z-50 border-b-4 border-amber-500/40 shadow-xl flex items-center justify-center">
              <div className="w-full h-full relative overflow-hidden curtain-texture opacity-90">
                {/* Drapery Valance scallops using absolute styling */}
                <div className="absolute bottom-1 left-0 right-0 flex justify-around text-amber-400 text-[10px] tracking-widest font-sans font-semibold gold-text-glow">
                  ✿ • • ✿ • • ✿ • • ✿ • • ✿ • • ✿ • • ✿ • • ✿
                </div>
              </div>
            </div>

            {/* Stage Left and Right Curtains */}
            <div className="flex-1 flex w-full relative pt-16 md:pt-24 pb-8">
              {/* Left Curtain */}
              <motion.div
                id="left-theatrical-curtain"
                animate={{ x: curtainsOpened ? "-100%" : "0%" }}
                transition={{ type: "spring", stiffness: 45, damping: 14 }}
                className="absolute top-0 bottom-0 left-0 w-1/2 bg-red-800 border-r border-red-950 flex flex-col items-end justify-center shadow-[10px_0_30px_rgba(0,0,0,0.6)] curtain-texture z-40 overflow-hidden"
              >
                {/* Gold vertical details on left curtain */}
                <div className="absolute top-0 bottom-0 right-3 w-[1px] bg-gradient-to-b from-amber-400/10 via-amber-400/45 to-amber-400/10" />
                <div className="absolute bottom-24 right-6 text-amber-400/35 text-5xl font-sans">⚜</div>
              </motion.div>

              {/* Right Curtain */}
              <motion.div
                id="right-theatrical-curtain"
                animate={{ x: curtainsOpened ? "100%" : "0%" }}
                transition={{ type: "spring", stiffness: 45, damping: 14 }}
                className="absolute top-0 bottom-0 right-0 w-1/2 bg-red-800 border-l border-red-950 flex flex-col items-start justify-center shadow-[-10px_0_30px_rgba(0,0,0,0.6)] curtain-texture z-40 overflow-hidden"
              >
                {/* Gold vertical details on right curtain */}
                <div className="absolute top-0 bottom-0 left-3 w-[1px] bg-gradient-to-b from-amber-400/10 via-amber-400/45 to-amber-400/10" />
                <div className="absolute bottom-24 left-6 text-amber-400/35 text-5xl font-sans">⚜</div>
              </motion.div>

              {/* Center Stage content and "Abrir telón" button (visible overlaying curtains) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-45 text-center bg-black/20 backdrop-blur-[1px] self-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="max-w-md mx-auto flex flex-col items-center justify-center"
                >
                  {/* Decorative golden theater seal */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 p-[2px] mb-6 shadow-lg shadow-amber-950/40">
                    <div className="w-full h-full rounded-full bg-red-950 flex items-center justify-center text-amber-400">
                      <Ticket className="w-8 h-8 fill-amber-400/10" />
                    </div>
                  </div>

                  <p className="font-sans text-xl md:text-2xl text-amber-200 font-extrabold mb-8 max-w-[280px] sm:max-w-sm mx-auto tracking-wide">
                    Sin guion, Sin ensayos, Solo tú y yo!
                  </p>

                  <motion.button
                    id="open-curtains-trigger"
                    onClick={handleOpenCurtains}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-8 py-4 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-600 text-red-950 text-lg font-extrabold font-sans tracking-widest rounded-full shadow-[0_4px_20px_rgba(251,191,36,0.5)] border border-amber-200 flex items-center gap-3 group overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                    <span>ABRIR TELÓN</span>
                    <Sparkles className="w-5 h-5 animate-spin text-red-950" style={{ animationDuration: '3s' }} />
                  </motion.button>
                    </motion.div>
              </div>
            </div>

            {/* Stage bottom board (Wooden feeling floor) */}
            <div className="h-10 bg-gradient-to-t from-black via-stone-900 to-amber-950/40 border-t border-amber-950 flex items-center justify-center z-50">
              <div className="w-2/3 h-[2px] bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main stage header spacer (appears once curtains are opened) */}
      <div className="h-4 z-20" />

      {/* Floating elements inside success state (Drifting up celebration) */}
      {accepted && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-25">
          {celebrateElements.map((el) => (
            <motion.div
              key={`celebrate-${el.id}`}
              initial={{ y: "110vh", x: `${el.x}vw`, opacity: 0, rotate: 0 }}
              animate={{
                y: "-10vh",
                opacity: [0, 1, 1, 0],
                rotate: el.rotateSpeed,
                x: [`${el.x}vw`, `${el.x + (Math.sin(el.id) * 12)}vw`]
              }}
              transition={{
                duration: el.duration,
                delay: el.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute"
              style={{ width: el.size, height: el.size }}
            >
              {el.type === 'heart' && (
                <Heart className="text-rose-500 w-full h-full fill-rose-500 drop-shadow-[0_2px_8px_rgba(244,63,94,0.4)]" />
              )}
              {el.type === 'star' && (
                <Sparkles className="text-amber-300 w-full h-full fill-amber-300 drop-shadow-[0_2px_8px_rgba(251,191,36,0.6)]" />
              )}
              {el.type === 'confetti-pink' && (
                <div className="w-2.5 h-2.5 bg-pink-400 rounded-sm shadow-md" />
              )}
              {el.type === 'confetti-gold' && (
                <div className="w-2 h-2 bg-amber-400 rounded-full shadow-md" />
              )}
              {el.type === 'confetti-rose' && (
                <div className="w-3 h-1.5 bg-red-600 rounded-sm shadow-md" />
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Main Card Area - Transitions between Invitation and Success Ticket */}
      <div className="flex-1 w-full max-w-md flex items-center justify-center my-4 z-30">
        <AnimatePresence mode="wait">
          {!accepted ? (
            // Phase 1: Interactive Letter Invitation with Red Glassmorphism
            <motion.div
              key="invitation-card-container"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={curtainsOpened ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              id="invitation-card"
              ref={cardRef}
              className="w-full bg-red-950/40 backdrop-blur-xl text-stone-100 p-6 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9)] border border-red-500/25 m-2 relative overflow-hidden flex flex-col justify-between min-h-[380px] theater-shadow"
            >
              {/* Inner border for elegant structural layering */}
              <div className="absolute inset-2 border border-red-500/15 rounded-xl pointer-events-none" />
              <div className="absolute inset-[10px] border border-red-500/5 rounded-lg pointer-events-none" />
              
              {/* Subtle background card pattern */}
              <div className="absolute top-3 right-3 text-red-500/10 font-sans text-6xl select-none">🎭</div>
              <div className="absolute bottom-3 left-3 text-red-500/10 font-sans text-6xl select-none">💕</div>

              {/* Decorative top ribbon */}
              <div className="w-full flex items-center justify-center gap-1.5 text-red-400/40 mb-2">
                <span className="text-xs">✦</span>
                <div className="w-12 h-[1px] bg-red-500/20" />
                <Heart className="w-3.5 h-3.5 fill-red-500/10" />
                <div className="w-12 h-[1px] bg-red-500/20" />
                <span className="text-xs">✦</span>
              </div>

              {/* Message content */}
              <div className="flex-1 flex flex-col justify-center text-center px-2 py-3">
               
                
                <p className="font-sans italic text-base font-semibold text-rose-200/90 leading-relaxed max-w-[280px] sm:max-w-sm mx-auto">
                  Entonces te propongo un sueño: una obra, una cita y una noche para recordar.
                </p>

                <div className="mt-6">
                  <p className="font-sans text-lg font-black text-rose-300 drop-shadow-sm flex items-center justify-center gap-2">
                    ¿Quieres ir al teatro conmigo?
                  </p>
                </div>
              </div>

              {/* Speech bubble for the escaping "No" button comments */}
              <AnimatePresence>
                {noBtnCount > 0 && (
                  <motion.div
                    key="speech-bubble"
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-red-900/90 backdrop-blur-md text-red-100 text-xs py-1.5 px-3.5 rounded-full border border-red-500/30 font-medium shadow-md z-30 whitespace-nowrap text-center"
                  >
                    {getNoBtnComment()}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Choice Buttons */}
              <div className="relative mt-4 pt-4 border-t border-red-500/15 flex flex-col items-center justify-center gap-3 z-20">
                <div className="flex flex-row items-center justify-center gap-4 min-h-[48px] w-full">
                  {/* YES Button */}
                  <motion.button
                    id="confirm-btn-yes"
                    onClick={handleAccept}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold rounded-full shadow-[0_4px_12px_rgba(239,68,68,0.4)] flex items-center justify-center gap-2 border border-red-400 cursor-pointer text-sm sm:text-base whitespace-nowrap animate-pulse"
                  >
                    <span>Sí, voy contigo</span>
                  </motion.button>

                  {/* NO Button (escapes on hover/touch) */}
                  <motion.button
                    id="reject-btn-no"
                    animate={{ x: noBtnPos.x, y: noBtnPos.y }}
                    transition={{ type: "spring", stiffness: 180, damping: 14 }}
                    onMouseEnter={handleNoButtonMove}
                    onTouchStart={handleNoButtonMove}
                    className="px-5 py-3 bg-white/10 text-stone-300 border border-white/10 hover:bg-white/20 font-semibold rounded-full flex items-center justify-center gap-1.5 text-sm sm:text-base cursor-default select-none whitespace-nowrap"
                  >
                    <span>No</span>
                  </motion.button>
                </div>

                {/* Subtitle helper hint */}
                <span className="text-xs font-sans italic text-rose-300/60 select-none animate-pulse">
                  Intenta decir que no...
                </span>
              </div>
            </motion.div>
          ) : (
            // Phase 2: Success Ticket with Red Glassmorphism
            <motion.div
              key="success-ticket-container"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="w-full bg-red-950/50 backdrop-blur-xl text-stone-100 rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9)] border border-red-500/25 m-2 relative overflow-hidden flex flex-col justify-between theater-shadow"
            >
              {/* Ticket jagged edge top and bottom simulation */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-radial-dots opacity-30" />
              
              {/* Premium Ticket Header Background */}
              <div className="bg-gradient-to-r from-red-900/40 to-red-950/40 text-amber-200 py-5 px-6 text-center border-b border-red-500/15 relative">
                {/* Decorative tickets holes on sides */}
                <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 rounded-full bg-[#150205] border-r border-red-500/20 z-30" />
                <div className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 rounded-full bg-[#150205] border-l border-red-500/20 z-30" />

                <div className="flex items-center justify-center gap-1.5 text-xs tracking-widest uppercase font-sans font-bold mb-1 opacity-80">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '4s' }} />
                </div>
                <h3 className="font-sans text-2xl font-black tracking-wide gold-text-glow">
                  Entrada para Dos
                </h3>
              </div>

              {/* Main Ticket body */}
              <div className="p-6 flex-1 flex flex-col justify-between relative">
                {/* Side dashed lines to look like detachable receipt */}
                <div className="absolute top-0 bottom-0 left-6 border-l border-dashed border-red-500/10 pointer-events-none" />

                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-500/10 text-red-400 mb-3"
                  >
                    <Heart className="w-6 h-6 fill-red-500 text-red-500 animate-bounce" />
                  </motion.div>
                  <h4 className="font-sans text-lg font-black text-amber-300 mb-2 leading-tight">
                    Sabía que dirías que sí
                  </h4>
                  
                </div>

                {/* Ticket Details */}
                <div className="bg-red-950/40 rounded-xl p-5 border border-red-500/15 shadow-inner relative">
                  <h5 className="font-sans text-xs font-extrabold tracking-widest text-amber-400/80 uppercase mb-4 flex items-center gap-1.5">
                    <Ticket className="w-3.5 h-3.5 text-amber-400" />
                    Detalles de la Cita:
                  </h5>

                  <div className="space-y-4 font-sans text-stone-100 pr-1">
                    <div className="flex items-start gap-3">
                      <span className="text-amber-400 text-sm mt-0.5 select-none">🎭</span>
                      <div>
                        <p className="text-[10px] uppercase font-sans font-bold text-amber-400/50 leading-none">Obra</p>
                        <p className="font-sans font-semibold text-sm sm:text-base text-stone-100 mt-1">{ticketDetails.obra}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-amber-400 text-sm mt-0.5 select-none">📅</span>
                      <div>
                        <p className="text-[10px] uppercase font-sans font-bold text-amber-400/50 leading-none">Fecha</p>
                        <p className="font-sans font-medium text-xs sm:text-sm text-stone-200 mt-1">{ticketDetails.fecha}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-amber-400 text-sm mt-0.5 select-none">⏰</span>
                      <div>
                        <p className="text-[10px] uppercase font-sans font-bold text-amber-400/50 leading-none">Hora</p>
                        <p className="font-sans font-medium text-xs sm:text-sm text-stone-200 mt-1">{ticketDetails.hora}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-amber-400 text-sm mt-0.5 select-none">📍</span>
                      <div>
                        <p className="text-[10px] uppercase font-sans font-bold text-amber-400/50 leading-none">Lugar</p>
                        <p className="font-sans font-medium text-xs sm:text-sm text-stone-200 mt-1">{ticketDetails.lugar}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 text-center flex flex-col items-center justify-center gap-2">
                  <div className="w-full flex items-center justify-center">
                      </div>
                  <button
                    onClick={handleReset}
                    className="text-stone-400 hover:text-amber-300 text-xs font-sans font-medium underline cursor-pointer mt-2"
                  >
                    Ver invitación de nuevo
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Elegant minimalist footer */}
      <footer className="w-full max-w-lg text-center pb-2 pt-1 z-20">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={curtainsOpened ? { opacity: 0.55 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
          className="font-sans text-[11px] tracking-wide text-stone-400 italic"
        >
          Hecho con amor • Te veo el viernes
        </motion.p>
      </footer>

      {/* Hidden YouTube Iframe for background music playback */}
      <iframe
        ref={iframeRef}
        id="youtube-music-player"
        width="1"
        height="1"
        src="https://www.youtube.com/embed/WjFuI1XeRV4?enablejsapi=1&autoplay=0&loop=1&playlist=WjFuI1XeRV4&controls=0&showinfo=0&rel=0"
        title="Fire on Fire - Solpulse Cover"
        className="absolute bottom-0 left-0 pointer-events-none opacity-0 w-[1px] h-[1px]"
        allow="autoplay; encrypted-media"
      />
    </main>
  );
}

