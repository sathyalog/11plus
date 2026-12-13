import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl text-center font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50 active:translate-y-px cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-gradient-to-r from-secondary to-orange-400 text-secondary-foreground shadow-[0_0_20px_#ffd16655] hover:brightness-110',
        secondary: 'bg-primary text-primary-foreground shadow-[0_0_18px_#4cc9f055] hover:brightness-110',
        outline: 'border-2 border-border bg-card hover:border-primary hover:bg-muted',
        ghost: 'hover:bg-muted',
        danger: 'bg-danger text-background hover:brightness-110',
        success: 'bg-success text-background hover:brightness-110',
      },
      size: { default: 'min-h-11 px-5 py-1.5 text-base', sm: 'min-h-9 px-3 py-1 text-sm', lg: 'min-h-14 px-6 py-2 text-lg sm:px-8', icon: 'h-10 w-10' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
