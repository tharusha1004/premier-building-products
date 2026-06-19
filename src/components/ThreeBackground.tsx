import React from 'react'
import { SimpleGlobe } from './SimpleGlobe'

interface ThreeBackgroundProps {
  variant?: 'hero' | 'header'
}

export const ThreeBackground: React.FC<ThreeBackgroundProps> = ({
  variant = 'hero',
}) => {
  // For hero variant, show the globe; for header, show a simpler version
  if (variant === 'hero') {
    return <SimpleGlobe />
  }
  
  // For header variant, show a simplified version
  return (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-10">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 rounded-full border-2 border-brand-red/20 animate-spin-slow" />
      </div>
    </div>
  )
}