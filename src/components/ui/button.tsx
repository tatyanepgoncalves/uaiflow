import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-xl border border-transparent bg-clip-padding font-medium text-sm outline-none transition-all duration-500 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
    variants: {
      size: {
        default:
          'h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon: 'size-8',
        'icon-lg': 'size-9',
        'icon-sm':
          'size-7 in-data-[slot=button-group]:rounded-lg rounded-[min(var(--radius-md),12px)]',
        'icon-xs':
          "size-6 in-data-[slot=button-group]:rounded-lg rounded-[min(var(--radius-md),10px)] [&_svg:not([class*='size-'])]:size-3",
        lg: 'h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        sm: "h-7 gap-1 in-data-[slot=button-group]:rounded-lg rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        xl: 'h-12',
        xs: "h-6 gap-1 in-data-[slot=button-group]:rounded-lg rounded-[min(var(--radius-md),10px)] px-2 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
      },
      variant: {
        auth: 'flex h-10 items-center justify-center space-x-2 rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] px-6 py-3 font-semibold text-md text-primary-foreground text-white shadow-[#6E44FF]/45 shadow-lg transition hover:bg-[#6E44FF] hover:bg-none disabled:opacity-50',
        back: 'h-10 rounded-2xl border border-zinc-700 bg-zinc-800 px-6 font-bold text-xs text-zinc-200 hover:bg-zinc-700',
        chunkSecondary:
          'rounded-full border border-[#ece5fd] bg-white px-4 text-[#6b6684] dark:border-[#B892FF]/15 dark:bg-[#181130] dark:text-white',
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        destructive:
          'bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 dark:hover:bg-destructive/30',
        dropdownAvatar:
          'rounded-full border border-zinc-200 bg-white py-2 pr-3 pl-2 shadow-[0,1px,2px,0_rgba(0,0,0,0.05)] dark:border-[#B892FF]/15 dark:bg-[#1F173D]/80',
        ghost:
          'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50',
        hero: 'flex items-center justify-center gap-2 rounded-xl bg-gradient-brand px-8 py-4 font-black text-primary-foreground text-sm shadow-primary/25 shadow-xl transition hover:bg-gradient-brand-hover sm:w-auto sm:text-base',
        link: 'text-primary underline-offset-4 hover:underline',
        next: 'h-10 rounded-xl bg-[#551EE7] px-6 font-bold text-white text-xs shadow-[#551EE7]/20 shadow-lg transition-all hover:bg-[#4412c9] sm:text-sm dark:text-white',
        outline:
          'rounded-xl border-input bg-card px-7 py-4 font-bold text-foreground text-sm hover:bg-accent hover:text-accent-foreground aria-expanded:bg-accent aria-expanded:text-accent-foreground sm:text-base',
        popoverContext:
          'border border-zinc-200 bg-popover px-4 text-popover-foreground hover:bg-popover-hover dark:border-white/10 dark:text-white',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
        theme:
          'flex items-center gap-2 rounded-md border bg-transparent p-2 text-text-tertiary hover:text-[#7A52FF] dark:text-[#a59cb8]',
      },
    },
  }
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      className={cn(buttonVariants({ className, size, variant }))}
      data-slot="button"
      {...props}
    />
  )
}

export { Button, buttonVariants }
