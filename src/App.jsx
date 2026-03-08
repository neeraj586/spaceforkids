import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Rocket, Star, Info, ChevronRight, Globe, Zap, Compass, 
  Map, BookOpen, Trophy, LayoutGrid, X, ArrowRight, ArrowLeft, Search,
  Sun, Moon, CircleDot, Mountain, Wind, MapPin, Orbit, Ghost
} from 'lucide-react'
import { CATEGORIES, LESSONS, CELESTIAL_BODIES } from './constants'

// --- Components ---

const VisualIcon = ({ type, size = 24, color = "white" }) => {
  const iconMap = {
    star: <Sun size={size} color={color} />,
    planet: <Globe size={size} color={color} />,
    dwarf: <CircleDot size={size} color={color} />,
    moon: <Moon size={size} color={color} />,
    asteroid: <Mountain size={size} color={color} />,
    comet: <Wind size={size} color={color} />,
    meteor: <Zap size={size} color={color} />,
    meteorite: <MapPin size={size} color={color} />,
    galaxy: <Compass size={size} color={color} />,
    solar_system: <Orbit size={size} color={color} />,
    sun: <Sun size={size} color={color} />,
    earth: <Globe size={size} color={color} />,
    mercurcy: <CircleDot size={size} color={color} />,
    venus: <CircleDot size={size} color={color} />,
    mars: <CircleDot size={size} color={color} />,
    jupiter: <CircleDot size={size} color={color} />,
    saturn: <Orbit size={size} color={color} />,
    uranus: <CircleDot size={size} color={color} />,
    neptune: <CircleDot size={size} color={color} />,
    pluto: <CircleDot size={size} color={color} />
  }
  return iconMap[type] || <Star size={size} color={color} />
}

const VisualElement = ({ type, size = 60, animated = true }) => {
  const colors = {
    sun: '#fcd34d', earth: '#3b82f6', moon: '#94a3b8', 
    asteroid: '#78716c', comet: '#22d3ee', meteor: '#f87171',
    galaxy: '#c084fc', solar_system: '#fbbf24'
  }
  const color = colors[type] || '#fff'

  if (type === 'comet') {
    return (
      <div style={{ position: 'relative' }}>
        <motion.div 
          animate={animated ? { x: [0, 5, 0], y: [0, -2, 0] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ width: size, height: size, borderRadius: '50%', background: `radial-gradient(circle at 30% 30%, ${color}, #000)`, boxShadow: `0 0 20px ${color}88` }} 
        />
        <div style={{ position: 'absolute', top: '50%', right: '-40px', transform: 'translateY(-50%)', width: '80px', height: size/2, background: `linear-gradient(to left, transparent, ${color}44)`, borderRadius: '50% 0 0 50%' }} />
      </div>
    )
  }

  if (type === 'meteor') {
    return (
      <div style={{ position: 'relative', width: size, height: size }}>
        <div style={{ position: 'absolute', width: '100px', height: '2px', background: `linear-gradient(to right, ${color}, transparent)`, transform: 'rotate(-45deg)', animation: 'meteor-streak 3s infinite' }} />
      </div>
    )
  }

  return (
    <motion.div
      animate={animated && type === 'sun' ? { scale: [1, 1.05, 1] } : {}}
      transition={{ repeat: Infinity, duration: 3 }}
      style={{ 
        width: size, height: size, borderRadius: '50%', 
        background: type === 'galaxy' ? `conic-gradient(from 0deg, #c084fc, #6366f1, #c084fc)` : `radial-gradient(circle at 30% 30%, ${color}, #000)`,
        boxShadow: `0 0 ${size/3}px ${color}66`,
        animation: type === 'sun' ? 'pulse-glow 3s infinite' : (type === 'galaxy' ? 'spin 10s infinite linear' : 'none')
      }}
    />
  )
}

function App() {
  const [view, setView] = useState('home') // home, basics, school, solar, quiz, galaxy
  const [selectedBody, setSelectedBody] = useState(null)
  const [currentLesson, setCurrentLesson] = useState(null)
  const [lessonStep, setLessonStep] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [quizScore, setQuizScore] = useState(0)
  const [quizStep, setQuizStep] = useState(0)
  const [galaxyStep, setGalaxyStep] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  const startLesson = (lesson) => {
    setCurrentLesson(lesson)
    setLessonStep(0)
    setView('school')
  }

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#050510] text-white">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
          <Rocket size={48} color="#9333ea" />
        </motion.div>
        <h1 className="mt-4 font-['Orbitron'] tracking-[2px]">PREPARING FOR TAKEOFF...</h1>
      </div>
    )
  }

  return (
    <div className="app-container">
      {/* Background Stars */}
      {[...Array(40)].map((_, i) => (
        <div key={i} className="star" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, width: `${1 + Math.random() * 2}px`, height: `${1 + Math.random() * 2}px`, animation: `twinkle ${2 + Math.random() * 4}s infinite linear` }} />
      ))}

      {/* Header */}
      <header>
        <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem' }}>
          <div>
            <h1 style={{ fontSize: '1.2rem', background: 'linear-gradient(to right, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {view === 'home' ? 'Space Adventurer' : view.toUpperCase()}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.65rem', fontWeight: '800' }}>LEVEL 1: ROOKIE EXPLORER</p>
          </div>
          {view !== 'home' && (
            <button onClick={() => setView('home')} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '0.5rem', borderRadius: '50%', color: 'white', cursor: 'pointer' }}>
              <LayoutGrid size={20} />
            </button>
          )}
        </motion.div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <AnimatePresence mode="wait">
          
          {/* --- HOME VIEW --- */}
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-6">
              
              <section className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.2), rgba(147, 51, 234, 0.2))' }}>
                <h2 style={{ fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <BookOpen size={18} color="var(--accent-blue)" /> Space Explorer School
                </h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>Start here to learn what's what in space!</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem' }}>
                  {LESSONS.map(lesson => (
                    <button key={lesson.id} onClick={() => startLesson(lesson)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem' }}>
                      <span style={{ fontSize: '0.8rem' }}>{lesson.title}</span>
                      <ChevronRight size={18} />
                    </button>
                  ))}
                  <button onClick={() => { setView('detective'); setQuizStep(0); setQuizScore(0); }} className="btn-primary" style={{ background: 'var(--accent-pink)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem' }}>
                    <span style={{ fontSize: '0.8rem' }}>MISSION: Space Detective</span>
                    <Trophy size={18} />
                  </button>
                </div>
              </section>

              <nav className="nav-grid">
                <button onClick={() => setView('solar')} className="glass-card nav-card">
                  <Globe size={32} color="var(--accent-blue)" />
                  <span style={{ fontSize: '0.8rem', fontWeight: '800' }}>SOLAR SYSTEM</span>
                </button>
                <button onClick={() => setView('basics')} className="glass-card nav-card">
                  <Compass size={32} color="var(--accent-purple)" />
                  <span style={{ fontSize: '0.8rem', fontWeight: '800' }}>SPACE DICTIONARY</span>
                </button>
                <button onClick={() => { setView('galaxy'); setGalaxyStep(0); }} className="glass-card nav-card">
                  <Search size={32} color="var(--accent-pink)" />
                  <span style={{ fontSize: '0.8rem', fontWeight: '800' }}>GALAXY ZOOM</span>
                </button>
                <button className="glass-card nav-card" style={{ opacity: 0.5 }}>
                  <Map size={32} color="#10b981" />
                  <span style={{ fontSize: '0.8rem', fontWeight: '800' }}>MISSIONS</span>
                </button>
              </nav>

              <section className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                 <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '12px' }}>
                    <Zap size={24} color="#fbbf24" />
                 </div>
                 <div>
                    <h3 style={{ fontSize: '0.85rem' }}>Daily Fact</h3>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>A galaxy is like a huge city of stars.</p>
                 </div>
              </section>
            </motion.div>
          )}

          {/* --- SPACE BASICS (DICTIONARY) VIEW --- */}
          {view === 'basics' && (
            <motion.div key="basics" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <h2 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 What is what in space?
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                {CATEGORIES.map(cat => (
                  <div key={cat.id} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '50px', height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                      <VisualIcon type={cat.id} size={28} color={cat.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '0.85rem', color: cat.color }}>{cat.name}</h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{cat.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* --- SCHOOL (LESSON) VIEW --- */}
          {view === 'school' && currentLesson && (
            <motion.div key="school" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="flex flex-col h-full">
              <div className="lesson-progress-bar">
                <div className="lesson-progress-fill" style={{ width: `${((lessonStep + 1) / currentLesson.steps.length) * 100}%` }} />
              </div>
              
              <div className="glass-card flex-1 flex flex-col items-center justify-between p-8" style={{ minHeight: '400px' }}>
                <h2 style={{ fontSize: '1rem', textAlign: 'center' }}>{currentLesson.title}</h2>
                
                <div className="visual-comparison">
                  {currentLesson.steps[lessonStep].objects.map((obj, i) => (
                    <div key={i} className="flex flex-col items-center gap-2" style={obj.id === 'earth' && currentLesson.steps[lessonStep].visual === 'moon_orbit' ? { position: 'relative' } : {}}>
                       <VisualElement type={obj.id} size={obj.type === 'star' ? 100 : (obj.type === 'planet' ? 60 : 30)} />
                       {obj.label && <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>{obj.label}</span>}
                       {obj.id === 'moon' && currentLesson.steps[lessonStep].visual === 'moon_orbit' && (
                         <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '120px', height: '120px', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '50%', animation: 'spin 5s infinite linear' }} />
                       )}
                    </div>
                  ))}
                  {currentLesson.steps[lessonStep].visual === 'planet_orbit' && (
                     <div style={{ position: 'absolute', width: '150px', height: '150px', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '50%', pointerEvents: 'none' }} />
                  )}
                </div>

                <p style={{ textAlign: 'center', fontSize: '1.1rem', lineHeight: '1.6', color: '#f8fafc' }}>
                  {currentLesson.steps[lessonStep].text}
                </p>

                <div className="flex gap-4 w-full mt-4">
                  {lessonStep > 0 && (
                    <button onClick={() => setLessonStep(s => s - 1)} className="btn-primary flex-1" style={{ background: 'rgba(255,255,255,0.1)', boxShadow: 'none' }}>
                       <ArrowLeft size={18} />
                    </button>
                  )}
                  <button 
                    onClick={() => {
                      if (lessonStep < currentLesson.steps.length - 1) setLessonStep(s => s + 1)
                      else setView('home')
                    }} 
                    className="btn-primary flex-[2]"
                    style={{ fontSize: '0.9rem' }}
                  >
                    {lessonStep < currentLesson.steps.length - 1 ? 'NEXT' : 'FINISH!'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* --- SPACE DETECTIVE (QUIZ) VIEW --- */}
          {view === 'detective' && (
            <motion.div key="detective" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-6">
               <h2 className="text-center text-xl">SPACE DETECTIVE</h2>
               <div className="glass-card p-8 flex flex-col items-center gap-6">
                  {quizStep === 0 && (
                    <>
                      <p className="text-center text-lg">Question 1: Which one is a Star?</p>
                      <div className="flex gap-4">
                        <button onClick={() => { setQuizScore(1); setQuizStep(1); }} className="glass-card flex flex-col items-center p-4"><VisualElement type="sun" size={60} /><span className="mt-2 text-xs">SUN</span></button>
                        <button onClick={() => setQuizStep(1)} className="glass-card flex flex-col items-center p-4"><VisualElement type="earth" size={60} /><span className="mt-2 text-xs">EARTH</span></button>
                      </div>
                    </>
                  )}
                  {quizStep === 1 && (
                    <div className="text-center">
                       <Trophy size={60} color="#fbbf24" className="m-auto mb-4" />
                       <h3 className="text-2xl mb-2">MISSION COMPLETE!</h3>
                       <p className="text-slate-400">You earned the "Space Rookie" badge!</p>
                       <button onClick={() => setView('home')} className="btn-primary mt-6 w-full">GO BACK HOME</button>
                    </div>
                  )}
               </div>
            </motion.div>
          )}

          {/* --- GALAXY ZOOM VIEW --- */}
          {view === 'galaxy' && (
            <motion.div key="galaxy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-6 items-center">
              <h2 className="text-center">THE BIG ZOOM</h2>
              <div className="relative glass-card w-full aspect-square overflow-hidden flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {galaxyStep === 0 && (
                    <motion.div key="z1" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 2, opacity: 0 }} className="flex flex-col items-center">
                       <VisualElement type="earth" size={100} />
                       <p className="mt-4">OUR HOME: EARTH</p>
                    </motion.div>
                  )}
                  {galaxyStep === 1 && (
                    <motion.div key="z2" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 2, opacity: 0 }} className="flex flex-col items-center">
                       <VisualElement type="solar_system" size={150} />
                       <p className="mt-4">THE SOLAR SYSTEM</p>
                    </motion.div>
                  )}
                  {galaxyStep === 2 && (
                    <motion.div key="z3" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center">
                       <VisualElement type="galaxy" size={200} />
                       <p className="mt-4">THE MILKY WAY GALAXY</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button 
                onClick={() => {
                  if (galaxyStep < 2) setGalaxyStep(s => s + 1)
                  else setView('home')
                }} 
                className="btn-primary w-full"
              >
                {galaxyStep < 2 ? 'ZOOM OUT!' : 'BACK TO EARTH'}
              </button>
            </motion.div>
          )}

          {/* --- SOLAR SYSTEM VIEW --- */}
          {view === 'solar' && (
            <motion.div key="solar" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Globe size={16} color="var(--accent-blue)" /> The Solar System
                </h2>
                <span style={{ fontSize: '0.7rem', color: 'var(--accent-purple)' }}>{CELESTIAL_BODIES.length} BODIES</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {CELESTIAL_BODIES.map((body, index) => (
                  <motion.div key={body.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }} whileHover={{ scale: 1.05, borderColor: body.color }} whileTap={{ scale: 0.95 }} className="glass-card flex flex-col items-center gap-3 p-5 cursor-pointer" onClick={() => setSelectedBody(body)}>
                    <VisualElement type={body.id} size={50} />
                    <span style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '1px' }}>{body.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* --- POPUP / MODAL --- */}
      <AnimatePresence>
        {selectedBody && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/90 flex items-center justify-center p-6 z-[100] backdrop-blur-md" onClick={() => setSelectedBody(null)}>
            <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} className="glass-card w-full max-w-sm bg-[#0a0a1a]" style={{ border: `1px solid ${selectedBody.color}33` }} onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center">
                 <VisualElement type={selectedBody.id} size={120} />
                 <h2 className="mt-6 text-2xl">{selectedBody.name}</h2>
                 <p className="text-[0.7rem] font-bold tracking-[2px] uppercase mb-4" style={{ color: selectedBody.color }}>{selectedBody.type}</p>
                 
                 <div className="bg-white/5 p-4 rounded-2xl w-full mb-6 border border-white/5">
                    <p className="text-sm leading-relaxed text-slate-300">{selectedBody.info}</p>
                    <div className="mt-4 pt-4 border-t border-white/5">
                       <p className="text-[0.65rem] text-purple-400 font-bold uppercase mb-1">PRO EXPLORER METAPHOR:</p>
                       <p className="text-xs text-slate-400 italic">"{selectedBody.metaphor}"</p>
                    </div>
                 </div>
                 
                 <button className="btn-primary w-full py-4 text-sm" onClick={() => setSelectedBody(null)}>GO BACK TO SPACE</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer style={{ marginTop: 'auto', textAlign: 'center', padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.65rem' }}>
        <p>MADE FOR YOUNG EXPLORERS • 2026</p>
      </footer>
    </div>
  )
}

export default App
