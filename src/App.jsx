

import {
  Suspense, useMemo, useRef, useState, useEffect
} from 'react'

import { Canvas, useFrame } from '@react-three/fiber'

import {
  Float, Sparkles, ContactShadows, Environment
} from '@react-three/drei'

import { motion, AnimatePresence } from 'framer-motion'

import confetti from 'canvas-confetti'

import {
  ArrowRight,
  ChevronLeft,
  Gift,
  Heart,
  ImagePlus,
  Volume2,
  VolumeX,
  Sparkles as SparkleIcon
} from 'lucide-react'


const GOLD = '#e8c477'

function Candle({ position, lit, index }) {
  const flame = useRef()
  const smoke = useRef()
  const smokeMaterial = useRef()
  const smokeStart = useRef(null)

  useFrame(({ clock }) => {
    const time = clock.elapsedTime

    if (flame.current && lit) {
      flame.current.scale.y =
        0.88 + Math.sin(time * 9 + index) * 0.12
      flame.current.rotation.z =
        Math.sin(time * 5 + index) * 0.08
    }

    if (smoke.current && !lit) {
      if (smokeStart.current === null) smokeStart.current = time

      const elapsed = time - smokeStart.current
      smoke.current.position.y = elapsed * 0.55
      smoke.current.scale.setScalar(1 + elapsed * 1.3)

      if (smokeMaterial.current) {
        smokeMaterial.current.opacity =
          Math.max(0, 0.48 - elapsed * 0.24)
      }
    }
  })

  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.045, 0.05, 0.46, 16]} />
        <meshStandardMaterial color="#f4e8d4" roughness={0.35} />
      </mesh>

      <mesh position={[0, 0.47, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.08, 8]} />
        <meshStandardMaterial color="#29202a" />
      </mesh>

      {lit && (
        <>
          <mesh ref={flame} position={[0, 0.59, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshBasicMaterial color="#ffb52e" />
          </mesh>
          <pointLight
            position={[0, 0.65, 0]}
            color="#ff9d32"
            intensity={1.3}
            distance={1.8}
          />
        </>
      )}

      {!lit && (
        <group position={[0, 0.53, 0]}>
          <mesh ref={smoke}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial
              ref={smokeMaterial}
              color="#c9c3ce"
              transparent
              opacity={0.48}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}
    </group>
  )
}

function CakeModel({ candlesLit }) {
  const group = useRef()

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y =
        Math.sin(clock.elapsedTime * 0.25) * 0.12
    }
  })

  const candles = useMemo(
    () => [-0.48, -0.16, 0.16, 0.48].map(
      (x, i) => [x, 1.55, i % 2 ? 0.12 : -0.12]
    ),
    []
  )

  return (
    <group ref={group} position={[0, -0.85, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.16, 0]}>
        <cylinderGeometry args={[1.15, 1.2, 0.32, 64]} />
        <meshStandardMaterial color="#17151b" roughness={0.28} />
      </mesh>

      <mesh castShadow receiveShadow position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.88, 0.92, 0.82, 64]} />
        <meshStandardMaterial color="#29232b" roughness={0.25} />
      </mesh>

      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.12, 64]} />
        <meshStandardMaterial color="#e8c477" roughness={0.25} />
      </mesh>

      <mesh position={[0, 1.23, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 0.04, 64]} />
        <meshStandardMaterial color="#f5e3bd" roughness={0.3} />
      </mesh>

      {candles.map((p, i) => (
        <Candle
          key={i}
          position={p}
          lit={candlesLit[i]}
          index={i}
        />
      ))}

      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[
              Math.cos(a) * 0.91,
              0.73,
              Math.sin(a) * 0.91
            ]}
          >
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial
              color="#f4cf83"
              metalness={0.55}
              roughness={0.25}
            />
          </mesh>
        )
      })}

      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[1.24, 1.24, 0.07, 64]} />
        <meshStandardMaterial
          color="#c69b59"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  )
}

function CakeScene({ candlesLit }) {
  return (
    <Canvas
      camera={{ position: [0, 2.5, 5.4], fov: 38 }}
      dpr={[1, 1.6]}
      shadows
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.1} />
      <spotLight
        position={[3, 5, 4]}
        angle={0.35}
        penumbra={1}
        intensity={2.3}
        castShadow
        color="#ffe1ae"
      />
      <pointLight
        position={[-3, 1, -2]}
        intensity={1.5}
        color="#a66bff"
      />

      <Suspense fallback={null}>
        <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.18}>
          <CakeModel candlesLit={candlesLit} />
        </Float>
        <Sparkles
          count={65}
          scale={5.5}
          size={2.2}
          speed={0.4}
          color="#f5d38d"
        />
        <Environment preset="city" />
        <ContactShadows
          position={[0, -0.91, 0]}
          opacity={0.4}
          scale={5}
          blur={2.5}
          far={3}
        />
      </Suspense>
    </Canvas>
  )
}

function burst(amount = 150) {
  confetti({
    particleCount: amount,
    spread: 100,
    startVelocity: 42,
    origin: { y: 0.62 },
    colors: ['#e8c477', '#fff1d0', '#ffffff', '#b88b42']
  })

  setTimeout(() => {
    confetti({
      particleCount: 65,
      spread: 125,
      startVelocity: 25,
      origin: { y: 0.5 },
      colors: ['#e8c477', '#ffffff']
    })
  }, 400)
}

function useBirthdayMusic() {
  const audioRef = useRef(null)
  const [musicOn, setMusicOn] = useState(false)

  const toggleMusic = async () => {
    if (musicOn) {
      if (audioRef.current) {
        await audioRef.current.close()
        audioRef.current = null
      }
      setMusicOn(false)
      return
    }

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext

    if (!AudioContextClass) {
      alert('Your browser does not support background audio.')
      return
    }

    const ctx = new AudioContextClass()
    await ctx.resume()

    const master = ctx.createGain()
    master.gain.value = 0.035
    master.connect(ctx.destination)

    const notes = [110, 164.81, 220, 329.63]

    notes.forEach((frequency, index) => {
      const oscillator = ctx.createOscillator()
      const volume = ctx.createGain()

      oscillator.type = index === 3 ? 'sine' : 'triangle'
      oscillator.frequency.value = frequency
      volume.gain.value = index === 3 ? 0.12 : 0.22

      oscillator.connect(volume)
      volume.connect(master)
      oscillator.start()
    })

    audioRef.current = ctx
    setMusicOn(true)
  }

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.close()
    }
  }, [])

  return { musicOn, toggleMusic }
}

export default function App() {
  const [stage, setStage] = useState('intro')
  const [candlesLit, setCandlesLit] = useState([true, true, true, true])
  const [blowing, setBlowing] = useState(false)
  const photos = [
  {
    id: 1,
    src: '/naleera1.webp'
  },
  {
    id: 2,
    src: '/naleera2.webp'
  },
  {
    id: 3,
    src: '/naleera3.webp'
  },
  {
     id: 4,
    src: '/naleera4.webp'
  }
]
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const { musicOn, toggleMusic } = useBirthdayMusic()

  const begin = () => {
    setStage('cake')
    burst(120)
  }

  const blowCandles = () => {
    if (blowing) return
    setBlowing(true)

    ;[0, 1, 2, 3].forEach(index => {
      setTimeout(() => {
        setCandlesLit(previous =>
          previous.map((lit, i) => i === index ? false : lit)
        )
      }, index * 500)
    })

    setTimeout(() => {
      burst(200)
      setStage('wish')
      setBlowing(false)
    }, 3100)
  }

  const uploadPhotos = (event) => {
    const files = Array.from(event.target.files || [])
    const imageFiles = files.filter(file => file.type.startsWith('image/'))

    const newPhotos = imageFiles.map(file => ({
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
      src: URL.createObjectURL(file),
      name: file.name
    }))

    setPhotos(previous => [...previous, ...newPhotos])
    event.target.value = ''
  }

  const removePhoto = (id) => {
    setPhotos(previous => {
      const photo = previous.find(item => item.id === id)
      if (photo) URL.revokeObjectURL(photo.src)
      return previous.filter(item => item.id !== id)
    })
  }

  return (
    <main className="app-shell">
      <div className="grain" />
      <div className="gold-glow glow-one" />
      <div className="gold-glow glow-two" />

      <div className="floating-stars" aria-hidden="true">
        {Array.from({ length: 35 }).map((_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 31 + 8) % 100}%`,
              top: `${(i * 43 + 4) % 100}%`,
              animationDelay: `${(i % 9) * 0.4}s`
            }}
          />
        ))}
      </div>

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">✦</span>
          A DAY TO REMEMBER
        </div>

        <button
          className={`music-button ${musicOn ? 'music-active' : ''}`}
          onClick={toggleMusic}
          aria-label="Toggle background music"
        >
          {musicOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          <span>{musicOn ? 'MUSIC ON' : 'MUSIC OFF'}</span>
        </button>
      </header>

      <AnimatePresence mode="wait">
        {stage === 'intro' && (
          <motion.section
            key="intro"
            className="intro-screen"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
            transition={{ duration: 0.9 }}
          >
            <div className="intro-crown">✧</div>
            <p className="eyebrow">A SPECIAL CELEBRATION</p>

            <h1 className="hero-title">
              For <em>Naleera</em>
            </h1>

            <div className="gold-divider"><span>✦</span></div>

            <p className="intro-copy">
              Tonight, the stars shine a little brighter.
              <br />
              This beautiful moment is all yours.
            </p>

            <button className="primary-button" onClick={begin}>
              <SparkleIcon size={17} />
              Enter The Celebration
              <ArrowRight size={17} />
            </button>

            <p className="micro-note">
              CREATED WITH LOVE · JUST FOR YOU
            </p>
          </motion.section>
        )}

        {stage === 'cake' && (
          <motion.section
            key="cake"
            className="cake-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
          >
            <div className="section-heading">
              <p className="eyebrow">YOUR MOMENT HAS ARRIVED</p>
              <h2 className="section-title">
                Make a <em>wish</em>
              </h2>
              <p className="section-copy">
                Four little flames. A thousand beautiful dreams.
              </p>
            </div>

            <div className="cake-stage">
              <CakeScene candlesLit={candlesLit} />
            </div>

            <div className="cake-caption">
              <span />
              A MOMENT MADE JUST FOR YOU
              <span />
            </div>

            <button
              className="primary-button"
              onClick={blowCandles}
              disabled={blowing}
            >
              <SparkleIcon size={17} />
              {blowing ? 'Make Your Wish...' : 'Blow Out The Candles'}
            </button>

            <p className="tap-hint">
              Close your eyes. Make a beautiful wish. ✨
            </p>
          </motion.section>
        )}

        {stage === 'wish' && (
          <motion.section
            key="wish"
            className="wish-screen"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="wish-icon"><Gift size={36} /></div>
            <p className="eyebrow">A WISH FROM THE HEART</p>

            <h2 className="section-title">
              Happy Birthday,
              <br />
              <em>Naleera!</em>
            </h2>

            <p className="wish-message">
              May your days sparkle with happiness, your heart overflow
              with love, and every dream find its way to you. Keep smiling,
              keep shining, and never stop being wonderfully you.
            </p>

            <div className="gold-divider"><span>✦</span></div>

            <div className="wish-signoff">
              <Heart size={16} fill={GOLD} /> With lots of love
            </div>

            <button
              className="primary-button"
              onClick={() => setStage('gallery')}
            >
              <ImagePlus size={17} />
              View Your Memories
              <ArrowRight size={17} />
            </button>

            <button
              className="text-button"
              onClick={() => {
                setStage('finale')
                burst(180)
              }}
            >
              Skip to the grand finale
            </button>
          </motion.section>
        )}

        {stage === 'gallery' && (
          <motion.section
            key="gallery"
            className="gallery-screen"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <p className="eyebrow">LITTLE MOMENTS, BIG MEMORIES</p>
            <h2 className="section-title">
              Beautiful <em>memories</em>
            </h2>
            <p className="section-copy">
              Add your favourite photos and make this celebration personal.
            </p>

            <p className="gallery-subtitle">
  Three beautiful moments, captured forever ❤️
</p>

           
<div className="photo-grid">
  {photos.map((photo, index) => (
    <motion.div
      className="photo-card"
      key={photo.id}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.15 }}
    >
      <button
        className="photo-open"
        onClick={() => setSelectedPhoto(photo)}
        aria-label="View photo"
      >
        <img
          src={photo.src}
          alt={`Naleera memory ${index + 1}`}
        />
      </button>
    </motion.div>
  ))}
</div>


            <div className="gallery-actions">
              <button className="secondary-button" onClick={() => setStage('wish')}>
                <ChevronLeft size={16} /> Back
              </button>
              <button
                className="primary-button"
                onClick={() => {
                  setStage('finale')
                  burst(200)
                }}
              >
                Grand Finale <ArrowRight size={17} />
              </button>
            </div>
          </motion.section>
        )}

        {stage === 'finale' && (
          <motion.section
            key="finale"
            className="wish-screen finale-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="finale-crown">✧</div>
            <p className="eyebrow">TODAY · TOMORROW · ALWAYS</p>

            <h2 className="finale-title">
              Keep shining,
              <br />
              <em>Naleera</em>
            </h2>

            <div className="gold-divider"><span>✦</span></div>

            <p className="wish-message">
              The world is brighter with you in it.
              Here's to another beautiful chapter filled
              with unforgettable moments.
            </p>

            <div className="finale-heart">♡</div>

            <p className="micro-note">
              YOU ARE LOVED · YOU ARE SPECIAL · YOU ARE MAGIC
            </p>

            <button
              className="secondary-button"
              onClick={() => {
                setStage('intro')
                setCandlesLit([true, true, true, true])
                setBlowing(false)
                burst(100)
              }}
            >
              Experience It Again ↗
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
            >
              ×
            </button>
            <img src={selectedPhoto.src} alt="Selected memory" />
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="footer">
        <span>✦</span>
        A CELEBRATION MADE WITH LOVE
        <span>✦</span>
      </footer>
    </main>
  )
}
