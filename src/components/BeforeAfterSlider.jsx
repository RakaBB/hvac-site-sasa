'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { ArrowLeftRight } from 'lucide-react'

export default function BeforeAfterSlider() {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(50)
  const dragging = useRef(false)

  const updatePosition = useCallback((clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPosition((x / rect.width) * 100)
  }, [])

  const onMouseDown = (e) => {
    dragging.current = true
    updatePosition(e.clientX)
  }

  const onTouchStart = (e) => {
    dragging.current = true
    updatePosition(e.touches[0].clientX)
  }

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return
      const x = e.touches ? e.touches[0].clientX : e.clientX
      updatePosition(x)
    }
    const onUp = () => { dragging.current = false }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchmove', onMove, { passive: true })
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [updatePosition])

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="ba-slider relative rounded-2xl overflow-hidden cursor-ew-resize select-none"
        style={{ height: '360px' }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        role="img"
        aria-label="Before and after comparison of coil cleaning"
      >
        {/* BEFORE — base layer (dirty coil) */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-800 via-amber-600 to-amber-900 flex items-center justify-center">
          {/* Simulated dirty coil visual */}
          <div className="w-full h-full relative overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(0deg, transparent, transparent 6px, rgba(139,90,43,0.4) 6px, rgba(139,90,43,0.4) 8px),
                  repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(101,60,20,0.3) 6px, rgba(101,60,20,0.3) 8px)
                `,
                background: 'linear-gradient(135deg, #92400e 0%, #78350f 30%, #a16207 60%, #713f12 100%)',
              }}
            />
            {/* Dust layer */}
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(ellipse at 30% 40%, rgba(180,140,80,0.6) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(160,120,60,0.5) 0%, transparent 50%)',
            }} />
            <div className="absolute bottom-6 left-6 bg-black/60 text-white text-sm font-semibold px-3 py-1.5 rounded-lg backdrop-blur-sm">
              Before — Arizona Dust Buildup
            </div>
          </div>
        </div>

        {/* AFTER — clipped layer (clean coil) */}
        <div
          className="ba-after absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, #0f766e 0%, #115e59 30%, #0d9488 60%, #0f766e 100%)',
          }}>
            <div className="absolute inset-0" style={{
              backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 7px, rgba(255,255,255,0.08) 7px, rgba(255,255,255,0.08) 8px),
                repeating-linear-gradient(90deg, transparent, transparent 7px, rgba(255,255,255,0.06) 7px, rgba(255,255,255,0.06) 8px)
              `,
            }} />
            <div className="absolute inset-0" style={{
              background: 'radial-gradient(ellipse at 40% 30%, rgba(255,255,255,0.12) 0%, transparent 60%)',
            }} />
          </div>
          <div className="absolute bottom-6 right-6 bg-black/60 text-white text-sm font-semibold px-3 py-1.5 rounded-lg backdrop-blur-sm">
            After — Professional Cleaning
          </div>
        </div>

        {/* Divider handle */}
        <div
          className="ba-handle"
          style={{ left: `calc(${position}% - 1.5px)` }}
        >
          <div className="ba-handle-circle">
            <ArrowLeftRight className="w-5 h-5 text-slate-700" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between text-sm text-slate-500 px-1">
        <span>← Drag to compare</span>
        <span>Slide to reveal →</span>
      </div>

      <p className="text-center text-sm text-slate-500 max-w-lg mx-auto">
        Cleaner coils improve efficiency, lower energy costs, and help extend the life of your system — especially critical in Arizona's dusty desert climate.
      </p>
    </div>
  )
}
