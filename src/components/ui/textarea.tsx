import { cn } from 'cn'
import type * as React from 'react'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 disabled:bg-input/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 dark:disabled:bg-input/80 bg-surface-container-low focus-visible:bg-card hover:bg-surface-container dark:bg-surface-container-lowest dark:hover:bg-surface-container-low dark:focus-visible:bg-card flex field-sizing-content min-h-16 w-full resize-none rounded-md border px-3 py-2 text-base transition-colors outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm',
        className
      )}
      data-slot="textarea"
      {...props}
    />
  )
}

export { Textarea }
