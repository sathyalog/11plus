import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@/lib/utils'

const badgeVariants = cva('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold', {
  variants: {
    variant: {
      default: 'bg-primary/10 text-primary',
      muted: 'bg-muted text-muted-foreground',
      yellow: 'bg-secondary/20 text-secondary',
      success: 'bg-success/15 text-success',
      danger: 'bg-danger/15 text-danger',
      pink: 'bg-accent/20 text-accent',
    },
  },
  defaultVariants: { variant: 'default' },
})

export function Badge({ className, variant, ...p }: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...p} />
}
