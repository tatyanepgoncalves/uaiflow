import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { tabsOptionsPerfil } from '@/types/menu'
import type { UserContextResponse } from '@/types/types'
import type { User } from '@/types/user'
import DataSection from './dados-pessoais/data-section'
import DeleteSection from './delete-user/delete-section'
import PasswordSection from './security-password/password-section'
import TabMobile from './tab-mobile'

interface TabsOptionsProps {
  user: User | null
  userContext: UserContextResponse
}

export default function TabsOptions({ user, userContext }: TabsOptionsProps) {
  return (
    <Tabs
      className="space-y-4 border-[#EAE6F8]"
      defaultValue="Dados Pessoais & Conta"
    >
      <TabsList className="my-10 w-full py-6 max-[600px]:hidden">
        {tabsOptionsPerfil.map((tab) => {
          const Icon = tab.icon

          return (
            <TabsTrigger
              className={cn('h-10', tab.className ?? '')}
              key={tab.title}
              value={tab.title}
            >
              <Icon className="h-4 w-4" />
              <p className="truncate">{tab.title}</p>
            </TabsTrigger>
          )
        })}
      </TabsList>

      <TabMobile />

      <TabsContent
        className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition-colors sm:p-8 dark:border-white/10 dark:bg-[#18112E]"
        value="Dados Pessoais & Conta"
      >
        <DataSection />
      </TabsContent>
      <TabsContent
        className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition-colors sm:p-8 dark:border-white/10 dark:bg-[#18112E]"
        value="Segurança & Senha"
      >
        <PasswordSection />
      </TabsContent>
      <TabsContent
        className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition-colors sm:p-8 dark:border-white/10 dark:bg-[#18112E]"
        value="Zona de Perigo"
      >
        <DeleteSection user={user} userContext={userContext} />
      </TabsContent>
    </Tabs>
  )
}
