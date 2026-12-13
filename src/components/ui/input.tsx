import * as React from 'react'
import { cn } from '@/lib/utils'

export function Input({ className, ...p }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn('h-11 w-full rounded-xl border-2 border-border bg-background px-4 text-foreground placeholder:text-muted-foreground text-base outline-none focus:border-primary', className)}
      {...p}
    />
  )
}
export function Label({ className, ...p }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn('mb-1 block text-sm font-bold', className)} {...p} />
}
