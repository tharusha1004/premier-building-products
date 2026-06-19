import React from 'react'
import { NzMapSvg, WhakairoLine } from '../components/Motifs'

export const About: React.FC = () => {
    return (
        <div className="bg-brand-warm-white min-h-screen">
            {/* Hero */}
            <div className="relative py-32 bg-brand-black overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000"
                        alt="NZ Mountain Landscape"
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-black/50 to-brand-black" />
                </div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl">
                        <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-[1.1]">
                            About Us
                        </h1>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="py-24">
                <div className="container mx-auto px-6">
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                        <div>
                            <WhakairoLine className="w-24 h-3 text-brand-red mb-6" />
                            <div className="prose prose-lg text-brand-slate">
                                <p>
                                    Premier Building Products Limited is a New Zealand-owned
                                    importer and distributor with over 30 years of industry
                                    experience. We thrive on research, development, and innovation
                                    to deliver high-quality building materials that fully comply
                                    with NZ building standards and codes.
                                </p>
                                <p>
                                    With a nationwide distribution network, a knowledgeable sales
                                    team, and stock available in both the North and South Islands,
                                    we provide reliable, on-time supply across the country. Our
                                    commitment to excellence makes us a trusted partner in the
                                    evolving New Zealand construction industry.
                                </p>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-[4/5] bg-brand-concrete relative overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000"
                                    alt="Modern NZ House"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </section>

                    {/* NZ Reach Motif Area */}
                    <section className="bg-white border border-brand-concrete p-12 md:p-20 mb-32 relative overflow-hidden">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-display font-bold text-brand-black mb-6">
                                    Nationwide Distribution
                                </h2>
                                <p className="text-brand-slate text-lg mb-8">
                                    With a nationwide distribution network and stock available in
                                    both the North and South Islands, we provide reliable, on-time
                                    supply across the country.
                                </p>
                            </div>
                            <div className="flex justify-center lg:justify-end">
                                <NzMapSvg className="w-64 h-auto text-brand-concrete" />
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}