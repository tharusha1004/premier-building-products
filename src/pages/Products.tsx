import React, { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Search,
    Filter,
    LayoutGrid,
    List,
    SlidersHorizontal,
    X,
    AlertCircle,
} from 'lucide-react'
import { products, categories } from '../data/products'
import type { Product } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { ProductSlideOver } from '../components/ProductSlideOver'
import { ThreeBackground } from '../components/ThreeBackground'

export const Products: React.FC = () => {
    const location = useLocation()
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategories, setSelectedCategories] = useState<string[]>([])
    const [sortBy, setSortBy] = useState<'name' | 'category'>('name')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const [showMobileFilters, setShowMobileFilters] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

    useEffect(() => {
        const params = new URLSearchParams(location.search)
        const cat = params.get('category')
        if (cat && categories.includes(cat as any)) {
            setSelectedCategories([cat])
        }
    }, [location])

    const filteredProducts = useMemo(() => {
        return products
            .filter((product) => {
                const matchesSearch =
                    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    product.description.toLowerCase().includes(searchQuery.toLowerCase())
                const matchesCategory =
                    selectedCategories.length === 0 ||
                    selectedCategories.includes(product.category)
                return matchesSearch && matchesCategory
            })
            .sort((a, b) => {
                if (sortBy === 'name') return a.name.localeCompare(b.name)
                if (sortBy === 'category') return a.category.localeCompare(b.category)
                return 0
            })
    }, [searchQuery, selectedCategories, sortBy])

    const toggleFilter = (
        setter: React.Dispatch<React.SetStateAction<string[]>>,
        value: string,
    ) => {
        setter((prev) =>
            prev.includes(value)
                ? prev.filter((item) => item !== value)
                : [...prev, value],
        )
    }

    const clearFilters = () => {
        setSelectedCategories([])
        setSearchQuery('')
    }

    const activeFiltersCount = selectedCategories.length

    return (
        <div className="bg-brand-warm-white min-h-screen pb-24">
            {/* Page Header */}
            <div className="relative bg-brand-black text-white py-16 overflow-hidden">
                <ThreeBackground variant="header" />
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        Product Catalog
                    </h1>
                    <p className="text-brand-cool-gray max-w-2xl">
                        Browse our comprehensive range of high-quality building materials.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Mobile Filter Toggle */}
                    <div className="lg:hidden flex items-center justify-between bg-white p-4 border border-brand-concrete">
                        <span className="font-bold text-brand-black flex items-center gap-2">
                            Filters & Search
                            {activeFiltersCount > 0 && (
                                <span className="bg-brand-red text-white text-xs px-2 py-0.5 rounded-full">
                                    {activeFiltersCount}
                                </span>
                            )}
                        </span>
                        <button
                            onClick={() => setShowMobileFilters(!showMobileFilters)}
                            className="p-2 bg-brand-concrete text-brand-black"
                        >
                            <SlidersHorizontal className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Sidebar Filters */}
                    <aside
                        className={`lg:w-1/4 flex-shrink-0 ${showMobileFilters ? 'block' : 'hidden lg:block'
                            }`}
                    >
                        <div className="bg-white border border-brand-concrete p-6 sticky top-28">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                                    <Filter className="w-4 h-4" /> Filters
                                </h2>
                                {(activeFiltersCount > 0 || searchQuery) && (
                                    <button
                                        onClick={clearFilters}
                                        className="text-xs text-brand-red font-bold uppercase tracking-wider hover:underline"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>

                            {/* Search */}
                            <div className="mb-8 relative">
                                <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                                    Search
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search products..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 bg-brand-warm-white border border-brand-concrete focus:border-brand-red focus:outline-none transition-colors text-sm"
                                    />
                                    <Search className="w-4 h-4 text-brand-slate absolute left-3 top-3.5" />
                                </div>
                            </div>

                            {/* Categories */}
                            <div className="mb-8">
                                <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-3">
                                    Categories
                                </label>
                                <div className="space-y-2">
                                    {categories.map((cat) => (
                                        <label
                                            key={cat}
                                            className="flex items-start gap-3 cursor-pointer group"
                                        >
                                            <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 border border-brand-concrete bg-brand-warm-white group-hover:border-brand-red transition-colors">
                                                <input
                                                    type="checkbox"
                                                    className="peer sr-only"
                                                    checked={selectedCategories.includes(cat)}
                                                    onChange={() => toggleFilter(setSelectedCategories, cat)}
                                                />
                                                <motion.div
                                                    initial={false}
                                                    animate={{
                                                        scale: selectedCategories.includes(cat) ? 1 : 0,
                                                    }}
                                                    className="w-3 h-3 bg-brand-red"
                                                />
                                            </div>
                                            <span
                                                className={`text-sm ${selectedCategories.includes(cat)
                                                        ? 'text-brand-black font-semibold'
                                                        : 'text-brand-slate'
                                                    }`}
                                            >
                                                {cat}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="lg:w-3/4">
                        {/* Active Filters Row */}
                        <AnimatePresence>
                            {activeFiltersCount > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex flex-wrap gap-2 mb-4"
                                >
                                    {[...selectedCategories].map((filter) => (
                                        <motion.span
                                            key={filter}
                                            layout
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.8, opacity: 0 }}
                                            className="inline-flex items-center gap-1 bg-white border border-brand-concrete text-xs font-bold px-3 py-1.5 text-brand-black"
                                        >
                                            {filter}
                                            <button
                                                onClick={() => {
                                                    if (selectedCategories.includes(filter))
                                                        toggleFilter(setSelectedCategories, filter)
                                                }}
                                                className="text-brand-slate hover:text-brand-red ml-1"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </motion.span>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Toolbar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white border border-brand-concrete p-4 mb-6 gap-4">
                            <div className="text-sm text-brand-slate font-medium">
                                Showing{' '}
                                <motion.span
                                    key={filteredProducts.length}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="font-bold text-brand-black inline-block"
                                >
                                    {filteredProducts.length}
                                </motion.span>{' '}
                                results
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-brand-slate">
                                        Sort by:
                                    </span>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value as any)}
                                        className="bg-brand-warm-white border border-brand-concrete text-sm py-1.5 px-3 focus:outline-none focus:border-brand-red"
                                    >
                                        <option value="name">Name (A-Z)</option>
                                        <option value="category">Category</option>
                                    </select>
                                </div>

                                <div className="hidden sm:flex items-center gap-1 border-l border-brand-concrete pl-4">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-1.5 ${viewMode === 'grid'
                                                ? 'text-brand-red'
                                                : 'text-brand-slate hover:text-brand-black'
                                            }`}
                                    >
                                        <LayoutGrid className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-1.5 ${viewMode === 'list'
                                                ? 'text-brand-red'
                                                : 'text-brand-slate hover:text-brand-black'
                                            }`}
                                    >
                                        <List className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid/List */}
                        {filteredProducts.length > 0 ? (
                            <motion.div
                                layout
                                className={`grid gap-6 ${viewMode === 'grid'
                                        ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                                        : 'grid-cols-1'
                                    }`}
                            >
                                <AnimatePresence mode="popLayout">
                                    {filteredProducts.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                            viewMode={viewMode}
                                            onClick={setSelectedProduct}
                                        />
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="bg-white border border-brand-concrete p-12 text-center flex flex-col items-center"
                            >
                                <div className="w-16 h-16 bg-brand-concrete rounded-full flex items-center justify-center mb-4">
                                    <AlertCircle className="w-6 h-6 text-brand-slate" />
                                </div>
                                <h3 className="font-display font-bold text-xl mb-2">
                                    No products match your criteria
                                </h3>
                                <p className="text-brand-slate mb-6 max-w-md">
                                    Try adjusting your filters or search query.
                                </p>
                                <button
                                    onClick={clearFilters}
                                    className="text-brand-red font-bold uppercase tracking-wider text-sm hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </motion.div>
                        )}
                    </main>
                </div>
            </div>

            <ProductSlideOver
                product={selectedProduct}
                isOpen={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
            />
        </div>
    )
}