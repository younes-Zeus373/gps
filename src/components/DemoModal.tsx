import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const screenshots = [
  { src: '/demo/0.jpeg', label: { fr: 'Carte en temps réel', ar: 'الخريطة المباشرة' } },
  { src: '/demo/1.jpeg', label: { fr: 'Liste des véhicules', ar: 'قائمة المركبات' } },
  { src: '/demo/2.jpeg', label: { fr: 'Détails du véhicule & Localisation GPS', ar: 'تفاصيل المركبة والموقع الجغرافي' } },
  { src: '/demo/3.jpeg', label: { fr: 'Signal & Alimentation', ar: 'الإشارة والطاقة' } },
  { src: '/demo/4.jpeg', label: { fr: 'Entrées & Sorties et carburant', ar: 'المدخلات والمخرجات و الوقود' } },
  { src: '/demo/5.jpeg', label: { fr: 'OBD2', ar: 'OBD2' } },
  { src: '/demo/6.jpeg', label: { fr: 'Données CAN', ar: 'بيانات CAN' } },
  { src: '/demo/7.jpeg', label: { fr: 'Données CAN', ar: 'بيانات CAN' } },
  { src: '/demo/8.jpeg', label: { fr: 'Tâches chauffeur', ar: 'مهام السائق' } },
]

type Props = {
  isOpen: boolean
  onClose: () => void
  lang: 'fr' | 'ar'
}

export default function DemoModal({ isOpen, onClose, lang }: Props) {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + screenshots.length) % screenshots.length)
  const next = () => setCurrent((c) => (c + 1) % screenshots.length)

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, current])

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        maxWidth: '420px',
        width: '100%',
      }}>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '-40px', right: 0,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '50%', width: '36px', height: '36px',
            color: 'white', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <X size={18} />
        </button>

        {/* Label */}
        <div style={{
          color: '#60a5fa', fontWeight: 600, fontSize: '14px',
          letterSpacing: '0.05em', textTransform: 'uppercase',
        }}>
          {screenshots[current].label[lang]}
        </div>

        {/* Phone mockup */}
        <div style={{
          position: 'relative',
          width: '260px',
          background: '#0f172a',
          borderRadius: '36px',
          padding: '12px',
          border: '2px solid rgba(255,255,255,0.15)',
          boxShadow: '0 0 40px rgba(37,99,235,0.3)',
        }}>
          {/* Phone notch */}
          <div style={{
            width: '80px', height: '20px',
            background: '#0f172a',
            borderRadius: '0 0 12px 12px',
            margin: '0 auto 8px',
            border: '2px solid rgba(255,255,255,0.1)',
            borderTop: 'none',
          }} />
          {/* Screenshot */}
          <img
            src={screenshots[current].src}
            alt={screenshots[current].label[lang]}
            style={{
              width: '100%',
              borderRadius: '20px',
              display: 'block',
              maxHeight: '480px',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={prev}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '50%', width: '40px', height: '40px',
              color: 'white', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Dots */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {screenshots.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? '20px' : '8px',
                  height: '8px',
                  borderRadius: '99px',
                  background: i === current ? '#2563eb' : 'rgba(255,255,255,0.3)',
                  border: 'none', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '50%', width: '40px', height: '40px',
              color: 'white', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Counter */}
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
          {current + 1} / {screenshots.length}
        </div>
      </div>
    </div>
  )
}
