import React, { useEffect, useMemo, useState, useRef } from 'react'
import gsap from 'gsap'
import { Search, FileText, ArrowRight } from 'lucide-react'
import { downloadCategories } from '../data/downloads'

export const Downloads: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const listRef = useRef<HTMLDivElement>(null)

    const filteredCategories = useMemo(() => {
        return downloadCategories.filter((cat) => {
            return cat.title.toLowerCase().includes(searchQuery.toLowerCase())
        })
    }, [searchQuery])

    useEffect(() => {
        if (listRef.current) {
            const items = listRef.current.children
            gsap.fromTo(
                items,
                { opacity: 0, y: 10 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    stagger: 0.05,
                    ease: 'power2.out',
                },
            )
        }
    }, [filteredCategories])

    return (
        <div className="bg-brand-warm-white min-h-screen pb-24">
            {/* Header */}
            <div className="bg-brand-black text-white py-20">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        Downloads
                    </h1>

                    <div className="inline-block bg-brand-red/10 border border-brand-red/30 px-6 py-3 rounded-full mb-6">
                        <p className="text-brand-red font-semibold">
                            Update: 11th December 2023 – BPIR Disclosure Information – version
                            1.0
                        </p>
                    </div>

                    <p className="text-brand-cool-gray max-w-2xl text-lg">
                        Intertek Reports, Appraisal Certificates, Installation Guides, QA
                        Plans and Other Documents.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-12 max-w-5xl">
                {/* Controls */}
                <div className="flex flex-col md:flex-row gap-6 mb-8">
                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Search categories..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-white border border-brand-concrete focus:border-brand-red focus:outline-none transition-colors shadow-sm"
                        />
                        <Search className="w-5 h-5 text-brand-slate absolute left-4 top-4" />
                    </div>
                </div>

                {/* List */}
                <div className="bg-white border border-brand-concrete shadow-sm">
                    {filteredCategories.length > 0 ? (
                        <div ref={listRef} className="divide-y divide-brand-concrete">
                            {filteredCategories.map((cat) => (
                                <div
                                    key={cat.id}
                                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-brand-warm-white transition-colors group cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="bg-brand-concrete p-3 group-hover:bg-brand-red transition-colors">
                                            <FileText className="w-6 h-6 text-brand-black group-hover:text-white transition-colors" />
                                        </div>
                                        <h3 className="font-display font-bold text-lg text-brand-black group-hover:text-brand-red transition-colors">
                                            {cat.title}
                                        </h3>
                                    </div>

                                    <button className="flex items-center justify-center gap-2 text-brand-slate group-hover:text-brand-red font-semibold transition-colors shrink-0">
                                        View Documents
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-12 text-center">
                            <FileText className="w-12 h-12 text-brand-concrete mx-auto mb-4" />
                            <h3 className="font-display font-bold text-xl mb-2">
                                No categories found
                            </h3>
                            <p className="text-brand-slate">Try adjusting your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}