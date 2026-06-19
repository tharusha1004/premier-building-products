import React from 'react'

export const WhakairoLine: React.FC<{
    className?: string
}> = ({ className = '' }) => (
    <svg
        viewBox="0 0 1000 20"
        preserveAspectRatio="none"
        className={className}
        fill="currentColor"
    >
        <path
            d="M0,10 L20,10 L30,0 L40,10 L60,10 L70,20 L80,10 L100,10 L110,0 L120,10 L140,10 L150,20 L160,10 L180,10 L190,0 L200,10 L220,10 L230,20 L240,10 L260,10 L270,0 L280,10 L300,10 L310,20 L320,10 L340,10 L350,0 L360,10 L380,10 L390,20 L400,10 L420,10 L430,0 L440,10 L460,10 L470,20 L480,10 L500,10 L510,0 L520,10 L540,10 L550,20 L560,10 L580,10 L590,0 L600,10 L620,10 L630,20 L640,10 L660,10 L670,0 L680,10 L700,10 L710,20 L720,10 L740,10 L750,0 L760,10 L780,10 L790,20 L800,10 L820,10 L830,0 L840,10 L860,10 L870,20 L880,10 L900,10 L910,0 L920,10 L940,10 L950,20 L960,10 L980,10 L990,0 L1000,10"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
        />
    </svg>
)

export const NzMapSvg: React.FC<{
    className?: string
}> = ({ className = '' }) => (
    <svg
        viewBox="0 0 200 300"
        className={className}
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
    >
        {/* North Island */}
        <path
            d="M120,20 Q130,10 140,30 T160,60 T170,90 Q160,100 140,110 T110,130 Q100,120 110,100 T100,80 T110,50 Z"
            opacity="0.8"
        />
        {/* South Island */}
        <path
            d="M100,140 Q110,150 90,170 T60,220 T30,260 Q20,250 40,220 T70,170 T90,140 Z"
            opacity="0.8"
        />
        {/* Location Pins */}
        <circle cx="135" cy="50" r="4" className="fill-brand-red animate-pulse" />
        <circle cx="140" cy="70" r="3" className="fill-brand-red opacity-70" />
        <circle cx="115" cy="125" r="4" className="fill-brand-red animate-pulse" />
        <circle cx="95" cy="165" r="4" className="fill-brand-red animate-pulse" />
        <circle cx="50" cy="230" r="3" className="fill-brand-red opacity-70" />
    </svg>
)