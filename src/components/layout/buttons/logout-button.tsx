'use client'

import { Loader2, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useLogout from '@/hooks/public/use-logout'
import { cn } from '@/lib/utils'

interface LogoutButtonProps {
  className?: string
}

export default function LogoutButton({ className }: LogoutButtonProps) {
  const { handleLogout, isLoggingOut } = useLogout()

  return (
    <Button
      aria-busy={isLoggingOut}
      className={cn(
        'group h-10 w-full cursor-pointer justify-start gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3 text-sm font-medium text-zinc-700 transition-all duration-150 hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-600 focus-visible:ring-violet-500/30 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-red-500/30 dark:hover:bg-red-500/15 dark:hover:text-red-400',
        className
      )}
      disabled={isLoggingOut}
      nativeButton={false}
      onClick={handleLogout}
      type="button"
      variant="ghost"
    >
      {isLoggingOut ? (
        <Loader2
          aria-hidden="true"
          className="size-4 shrink-0 animate-spin text-violet-500"
        />
      ) : (
        <LogOut
          aria-hidden="true"
          className="size-4 shrink-0 text-zinc-500 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-red-500 dark:text-zinc-400 dark:group-hover:text-red-400"
        />
      )}

      <span className="group-data-[collapsible=icon]:sr-only">
        {isLoggingOut ? 'Saindo...' : 'Sair da conta'}
      </span>
    </Button>
  )
}
