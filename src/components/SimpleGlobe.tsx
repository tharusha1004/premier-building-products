import React from 'react'

export const SimpleGlobe: React.FC = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-end pointer-events-none z-0">
      <div className="relative w-[500px] h-[500px] mr-16 opacity-40">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-brand-red/40 animate-spin-slow" />
        
        {/* Middle ring */}
        <div className="absolute inset-8 rounded-full border-2 border-brand-red/30 animate-spin-slower-reverse" />
        
        {/* Inner ring */}
        <div className="absolute inset-16 rounded-full border-2 border-brand-red/20 animate-spin-slowest" />
        
        {/* Center dot */}
        <div className="absolute inset-1/3 rounded-full bg-brand-red/30 animate-pulse" />
        
        {/* Orbiting dots */}
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2
          const radius = 45
          const x = 50 + radius * Math.cos(angle) - 3
          const y = 50 + radius * Math.sin(angle) - 3
          return (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full bg-brand-red/70 animate-pulse"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '2s',
              }}
            />
          )
        })}
        
        {/* Additional orbiting dots on inner orbit */}
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2 + Math.PI / 8
          const radius = 30
          const x = 50 + radius * Math.cos(angle) - 2
          const y = 50 + radius * Math.sin(angle) - 2
          return (
            <div
              key={`inner-${i}`}
              className="absolute w-2 h-2 rounded-full bg-brand-red/50 animate-pulse"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                animationDelay: `${i * 0.3 + 0.5}s`,
                animationDuration: '1.5s',
              }}
            />
          )
        })}
      </div>
    </div>
  )
}