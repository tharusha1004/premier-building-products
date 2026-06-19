import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface LayoutProps {
    children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    const location = useLocation()

    useEffect(() => {
        window.scrollTo(0, 0)
        const timers = [
            setTimeout(() => ScrollTrigger.refresh(), 100),
            setTimeout(() => ScrollTrigger.refresh(), 350),
        ]
        return () => timers.forEach(clearTimeout)
    }, [location.pathname])

    return (
        <div className="min-h-screen flex flex-col pt-[88px]">
            <Navbar />
            <AnimatePresence mode="wait">
                <motion.main
                    key={location.pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    onAnimationComplete={() => ScrollTrigger.refresh()}
                    className="flex-grow"
                >
                    {children}
                </motion.main>
            </AnimatePresence>
            <Footer />
        </div>
    )
}