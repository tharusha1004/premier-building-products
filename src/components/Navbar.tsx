import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from './Button'

const links = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Downloads', path: '/downloads' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
]

export const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setMobileMenuOpen(false)
    }, [location.pathname])

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                        ? 'bg-brand-black/95 backdrop-blur-md py-4 shadow-lg'
                        : 'bg-brand-black py-6'
                    }`}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-brand-red flex items-center justify-center text-white font-display font-bold text-xl leading-none">
                            PBP
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white font-display font-bold text-lg leading-tight tracking-tight group-hover:text-brand-red transition-colors">
                                PREMIER
                            </span>
                            <span className="text-brand-cool-gray text-xs font-medium tracking-widest uppercase">
                                Building Products
                            </span>
                        </div>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {links.map((link) => {
                            const isActive = location.pathname === link.path
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="relative text-sm font-semibold tracking-wide text-white hover:text-brand-red transition-colors py-2"
                                >
                                    {link.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-red"
                                            initial={false}
                                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>

                    <div className="hidden md:flex items-center gap-4">
                        <a
                            href="tel:0800PREMIER"
                            className="flex items-center gap-2 text-brand-cool-gray hover:text-white transition-colors text-sm font-medium"
                        >
                            <Phone className="w-4 h-4" />
                            0800 PREMIER
                        </a>
                        <Button variant="primary" size="sm" href="/products">
                            View Catalog
                        </Button>
                    </div>

                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setMobileMenuOpen(true)}
                        aria-label="Open menu"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 z-50 md:hidden backdrop-blur-sm"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-brand-black z-50 md:hidden shadow-2xl flex flex-col"
                        >
                            <div className="p-6 flex justify-end">
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-brand-cool-gray hover:text-white p-2"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <nav className="flex-1 px-6 flex flex-col gap-6">
                                {links.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <Link
                                            to={link.path}
                                            className={`text-2xl font-display font-bold block ${location.pathname === link.path
                                                    ? 'text-brand-red'
                                                    : 'text-white'
                                                }`}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            <div className="p-6 border-t border-brand-charcoal">
                                <Button variant="primary" fullWidth href="/products" className="mb-4">
                                    View Catalog
                                </Button>
                                <a
                                    href="tel:0800PREMIER"
                                    className="flex items-center justify-center gap-2 text-brand-cool-gray py-3"
                                >
                                    <Phone className="w-5 h-5" />
                                    0800 PREMIER
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}