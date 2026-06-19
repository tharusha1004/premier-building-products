import React, { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    href?: string
    withArrow?: boolean
    fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            variant = 'primary',
            size = 'md',
            href,
            withArrow,
            fullWidth,
            className = '',
            ...props
        },
        ref,
    ) => {
        const baseStyles =
            'relative inline-flex items-center justify-center font-display font-semibold tracking-wide transition-colors duration-300 overflow-hidden group'
        const variants = {
            primary: 'bg-brand-red text-white hover:bg-brand-dark-red',
            secondary: 'bg-brand-black text-white hover:bg-brand-charcoal',
            outline:
                'border-2 border-brand-black text-brand-black hover:bg-brand-black hover:text-white',
            ghost: 'text-brand-black hover:text-brand-red',
        }
        const sizes = {
            sm: 'px-4 py-2 text-sm',
            md: 'px-6 py-3 text-base',
            lg: 'px-8 py-4 text-lg',
        }
        const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`

        const content = (
            <>
                <span className="relative z-10 flex items-center gap-2">
                    {children}
                    {withArrow && (
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    )}
                </span>
                {variant !== 'ghost' && (
                    <motion.div
                        className="absolute inset-0 bg-black/10 origin-left"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                    />
                )}
            </>
        )

        if (href) {
            return (
                <Link to={href} className={classes}>
                    {content}
                </Link>
            )
        }

        return (
            <button ref={ref} className={classes} {...props}>
                {content}
            </button>
        )
    },
)

Button.displayName = 'Button'