import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-accent-primary text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/25',
        secondary:
          'glass text-white hover:bg-white/10 border border-white/10',
        outline:
          'border border-white/20 text-white hover:bg-white/5 hover:border-white/40',
        ghost: 'text-gray-300 hover:text-white hover:bg-white/5',
        gradient:
          'bg-gradient-to-r from-accent-primary via-accent-highlight to-accent-secondary text-white hover:opacity-90 shadow-lg shadow-purple-500/20',
      },
      size: {
        default: 'h-12 px-8 text-sm',
        sm: 'h-10 px-6 text-sm',
        lg: 'h-14 px-10 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
