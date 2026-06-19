import React, { useEffect, useRef, Fragment } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import { Button } from '../components/Button'
import { categories, products } from '../data/products'
//import { ThreeBackground } from '../components/ThreeBackground'
import { WhakairoLine } from '../components/Motifs'

export const Home: React.FC = () => {
    const heroTextRef = useRef<HTMLHeadingElement>(null)
    const marqueeRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (heroTextRef.current) {
                const lines = heroTextRef.current.querySelectorAll('.hero-line')
                gsap.fromTo(
                    lines,
                    { y: 100, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        stagger: 0.15,
                        ease: 'power3.out',
                        delay: 0.2,
                    },
                )
            }
            if (marqueeRef.current) {
                const track = marqueeRef.current.querySelector('.marquee-track')
                if (track) {
                    gsap.to(track, {
                        xPercent: -50,
                        ease: 'none',
                        duration: 25,
                        repeat: -1,
                    })
                }
            }
        })
        return () => ctx.revert()
    }, [])

    return (
        <div className="overflow-hidden bg-brand-warm-white">
            {/* HERO SECTION */}
            <section className="relative h-[90vh] min-h-[600px] flex items-center bg-brand-black overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1485083269755-a7b559a4fe5e?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="NZ Industrial Construction Site"
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent" />
                </div>

                {/* <ThreeBackground variant="hero" /> */}

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl">
                        <div className="flex items-center gap-4 mb-6 opacity-0 animate-fadeIn">
                            <div className="w-12 h-1 bg-brand-red" />
                            <span className="text-brand-red font-bold tracking-widest uppercase text-sm">
                                Your trusted supply partner
                            </span>
                        </div>

                        <h1
                            ref={heroTextRef}
                            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[1.05] mb-8 overflow-hidden"
                        >
                            <div className="hero-line">We are Global Sourcing</div>
                            <div className="hero-line text-brand-cool-gray">
                                Specialists for the
                            </div>
                            <div className="hero-line">Building Products Sector</div>
                        </h1>

                        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fadeIn [animation-delay:0.6s]">
                            <Button variant="primary" size="lg" href="/products" withArrow>
                                View Our Core Product Range
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                href="/contact"
                                className="border-white text-white hover:bg-white hover:text-brand-black"
                            >
                                Call 0800 PREMIER
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* MARQUEE STRIP */}
            <div
                ref={marqueeRef}
                className="bg-brand-red text-white py-4 overflow-hidden border-y border-brand-dark-red"
            >
                <div className="marquee-track flex whitespace-nowrap text-sm font-bold tracking-widest uppercase">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="flex items-center">
                            {products.map((p) => (
                                <Fragment key={p.id}>
                                    <span className="mx-8">{p.name}</span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                                </Fragment>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* INTRO */}
            <section className="py-24 bg-brand-warm-white relative">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <WhakairoLine className="w-32 h-4 text-brand-red mx-auto mb-8" />
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-brand-black leading-tight mb-8">
                            Premier Building Products Limited is a New Zealand-owned importer
                            and distributor with over 30 years of industry experience.
                        </h2>
                        <p className="text-lg text-brand-slate leading-relaxed mb-10">
                            We thrive on research, development, and innovation to deliver
                            high-quality building materials that fully comply with NZ building
                            standards and codes. With a nationwide distribution network, a
                            knowledgeable sales team, and stock available in both the North
                            and South Islands, we provide reliable, on-time supply across the
                            country.
                        </p>
                        <Button variant="outline" href="/about" withArrow>
                            Read Our Full Story
                        </Button>
                    </div>
                </div>
            </section>

            {/* CATEGORIES PREVIEW */}
            <section className="py-24 bg-brand-concrete">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-brand-red font-display font-bold">
                                    01
                                </span>
                                <span className="text-brand-slate uppercase tracking-widest text-xs font-bold">
                                    Our Range
                                </span>
                            </div>
                            <h2 className="text-4xl font-display font-bold text-brand-black">
                                Core Categories
                            </h2>
                        </div>
                        <Button variant="outline" href="/products" withArrow>
                            View All Products
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {categories.map((cat) => (
                            <Link
                                key={cat}
                                to={`/products?category=${encodeURIComponent(cat)}`}
                                className="group block bg-white p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden h-full border-b-4 border-transparent hover:border-brand-red"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-concrete/30 rounded-bl-full -mr-8 -mt-8 group-hover:bg-brand-red/5 transition-colors" />
                                <h3 className="font-display font-bold text-xl text-brand-black pr-8 group-hover:text-brand-red transition-colors">
                                    {cat}
                                </h3>
                                <div className="mt-8 flex items-center text-xs font-bold uppercase tracking-wider text-brand-slate group-hover:text-brand-red transition-colors">
                                    Explore{' '}
                                    <ArrowRight className="w-3 h-3 ml-2 transform group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA BAND */}
            <section className="py-20 bg-brand-black text-white text-center">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                        Ready to partner with us?
                    </h2>
                    <p className="text-brand-cool-gray mb-8 text-lg">
                        Get in touch with our sales team today to discuss your project
                        requirements.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button variant="primary" size="lg" href="/contact" withArrow>
                            Contact Our Sales Team
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}