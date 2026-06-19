import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { Product } from '../data/products'

interface ProductCardProps {
  product: Product
  viewMode?: 'grid' | 'list'
  onClick: (product: Product) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  viewMode = 'grid',
  onClick,
}) => {
  const isList = viewMode === 'list'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className={`group bg-white border border-brand-concrete cursor-pointer overflow-hidden flex ${
        isList ? 'flex-row h-48' : 'flex-col h-full'
      }`}
      onClick={() => onClick(product)}
    >
      <div
        className={`relative overflow-hidden bg-brand-concrete ${
          isList ? 'w-48 shrink-0' : 'aspect-[4/3] w-full'
        }`}
      >
        <motion.img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/20 transition-colors duration-300" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-red transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </div>

      <div className={`p-5 flex flex-col flex-grow ${isList ? 'justify-center' : ''}`}>
        <div className="mb-2">
          <span className="text-brand-red text-[10px] font-bold uppercase tracking-widest">
            {product.category}
          </span>
        </div>
        <h3 className="font-display font-bold text-lg text-brand-black mb-1 line-clamp-2 group-hover:text-brand-red transition-colors">
          {product.name}
        </h3>
        <p className="text-brand-slate text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto flex items-center text-sm font-semibold text-brand-black group-hover:text-brand-red transition-colors">
          <span className="relative overflow-hidden">
            View Details
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-red transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
          </span>
          <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  )
}