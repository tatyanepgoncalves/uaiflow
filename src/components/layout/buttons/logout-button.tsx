'use client'

import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useLogout from '@/hooks/public/use-logout'

export default function LogoutButton() {
  const { handleLogout, isLoggingOut } = useLogout()

  return (
    <Button
      className="h-10 w-full justify-start gap-2 dark:bg-transparent"
      disabled={isLoggingOut}
      onClick={handleLogout}
      type="button"
      variant="destructive"
    >
      <LogOut />
      <span className="font-semibold group-data-[collapsible=icon]:sr-only">
        Sair da conta
      </span>
    </Button>
  )
}
