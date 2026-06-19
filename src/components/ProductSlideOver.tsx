import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { Product } from '../data/products'
import { Button } from './Button'

interface ProductSlideOverProps {
    product: Product | null
    isOpen: boolean
    onClose: () => void
}

export const ProductSlideOver: React.FC<ProductSlideOverProps> = ({
    product,
    isOpen,
    onClose,
}) => {
    if (!product) return null

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-brand-black/60 backdrop-blur-sm z-50"
                    />

                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-brand-concrete bg-brand-warm-white">
                            <span className="text-brand-red text-xs font-bold uppercase tracking-widest">
                                {product.category}
                            </span>
                            <button
                                onClick={onClose}
                                className="text-brand-slate hover:text-brand-black transition-colors p-2 -mr-2"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto hide-scrollbar">
                            <div className="aspect-[4/3] w-full bg-brand-concrete relative">
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="p-6">
                                <h2 className="font-display font-bold text-2xl text-brand-black mb-4">
                                    {product.name}
                                </h2>
                                <div className="prose prose-sm text-brand-slate mb-8">
                                    <p>{product.description}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-brand-concrete bg-brand-warm-white flex flex-col gap-3">
                            <Button variant="primary" fullWidth href="/contact" withArrow>
                                Contact Sales Team
                            </Button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}