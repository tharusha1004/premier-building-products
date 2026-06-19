import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, ArrowRight } from 'lucide-react'
import { WhakairoLine } from './Motifs'

export const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-black text-white pt-20 pb-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full opacity-10">
                <WhakairoLine className="w-full h-4 text-brand-red" />
            </div>

            <div className="container mx-auto px-6 relative z-10 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 bg-brand-red flex items-center justify-center text-white font-display font-bold text-xl leading-none">
                                PBP
                            </div>
                            <div className="flex flex-col">
                                <span className="text-white font-display font-bold text-lg leading-tight tracking-tight">
                                    PREMIER
                                </span>
                                <span className="text-brand-cool-gray text-xs font-medium tracking-widest uppercase">
                                    Building Products
                                </span>
                            </div>
                        </div>
                        <p className="text-brand-cool-gray text-sm leading-relaxed mb-6">
                            We are Global Sourcing Specialists for the Building Products
                            Sector. A New Zealand-owned importer and distributor.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {['Home', 'Products', 'Downloads', 'About', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                        className="text-brand-cool-gray hover:text-brand-red transition-colors text-sm flex items-center gap-2 group"
                                    >
                                        <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">
                            Core Range
                        </h4>
                        <ul className="space-y-3">
                            {[
                                'Premier Plywood',
                                'Premier Gypsum Board',
                                'Fiber Cement Board',
                                'Builders Polythene',
                                'Y-Posts and Caps',
                            ].map((item) => (
                                <li key={item}>
                                    <Link
                                        to="/products"
                                        className="text-brand-cool-gray hover:text-brand-red transition-colors text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-brand-cool-gray text-sm">
                                <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                                <span>
                                    17A Gabador Place,
                                    <br />
                                    Mt. Wellington, Auckland, 1060
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-brand-cool-gray text-sm">
                                <Phone className="w-5 h-5 text-brand-red shrink-0" />
                                <a
                                    href="tel:0800PREMIER"
                                    className="hover:text-white transition-colors"
                                >
                                    0800 PREMIER (773643)
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-brand-charcoal pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-brand-cool-gray text-xs">
                        &copy; {new Date().getFullYear()} Premier Building Products Limited.
                        All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}