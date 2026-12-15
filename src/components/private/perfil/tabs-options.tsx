import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { tabsOptionsPerfil } from '@/types/menu'
import type { User } from '@/types/user'
import DataSection from './dados-pessoais/data-section'
import DeleteSection from './delete-section/delete-section'
import PasswordSection from './security-password/password-section'
import TabMobile from './tab-mobile'

interface TabsOptionsProps {
  user: User | null
}

const panelClass =
  'border-border/90 bg-card w-full rounded-3xl border p-5 shadow-xs transition-colors sm:p-7 dark:border-zinc-800/90'

export default function TabsOptions({ user }: TabsOptionsProps) {
  return (
    <Tabs className="w-full space-y-5" defaultValue="Dados Pessoais & Conta">
      <TabsList className="my-2 w-full justify-between gap-1.5 p-1.5 max-[600px]:hidden">
        {tabsOptionsPerfil.map((tab) => {
          const Icon = tab.icon

          return (
            <TabsTrigger
              className={cn('h-10 flex-1 px-4', tab.className ?? '')}
              key={tab.title}
              value={tab.title}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <span className="truncate">{tab.title}</span>
            </TabsTrigger>
          )
        })}
      </TabsList>

      <TabMobile />

      <TabsContent className={panelClass} value="Dados Pessoais & Conta">
        <DataSection />
      </TabsContent>

      <TabsContent className={panelClass} value="Segurança & Senha">
        <PasswordSection />
      </TabsContent>

      <TabsContent className={panelClass} value="Zona de Perigo">
        {user ? <DeleteSection user={user} /> : null}
      </TabsContent>
    </Tabs>
  )
}
