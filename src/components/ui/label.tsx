'use client'

import { cn } from 'cn'
import type * as React from 'react'

function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      className={cn(
        'flex items-center gap-2 pl-1 text-xs leading-none font-medium tracking-[0.24px] text-neutral-700 transition-colors duration-200 select-none dark:text-neutral-300',
        'group-focus-within/field:text-primary-700 dark:group-focus-within/field:text-primary-300',
        'group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        className
      )}
      data-slot="label"
      {...props}
    />
  )
}

export { Label }
