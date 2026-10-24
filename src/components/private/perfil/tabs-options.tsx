import { RotateCwClock, TriangleAlert, User } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const tabsOptionsPerfil = [
  { icon: User, title: 'Dados Pessoais & Conta' },
  { icon: RotateCwClock, title: 'Segurança & Senha' },
  {
    className: 'text-[#BA1A1A] dark:text-[#EF7A85]',
    icon: TriangleAlert,
    title: 'Zona de Perigo',
  },
]

export default function TabsOptions() {
  return (
    <Tabs className="border-[#EAE6F8]" defaultValue="Dados Pessoais & Conta">
      <TabsList className="my-10">
        {tabsOptionsPerfil.map((tab) => {
          const Icon = tab.icon

          return (
            <TabsTrigger key={tab.title} value={tab.title}>
              <Icon className="h-4 w-4" />
              {tab.title}
            </TabsTrigger>
          )
        })}
      </TabsList>

      <TabsContent
        className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition-colors sm:p-8 dark:border-white/10 dark:bg-[#18112E]"
        value="Dados Pessoais & Conta"
      >
        <p className="text-muted-foreground text-sm">
          Aqui você pode atualizar seus dados pessoais e informações da conta.
        </p>
      </TabsContent>
      <TabsContent
        className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition-colors sm:p-8 dark:border-white/10 dark:bg-[#18112E]"
        value="Segurança & Senha"
      >
        <p className="text-muted-foreground text-sm">
          Gerencie sua segurança e altere sua senha aqui.
        </p>
      </TabsContent>
      <TabsContent
        className="w-full rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs transition-colors sm:p-8 dark:border-white/10 dark:bg-[#18112E]"
        value="Zona de Perigo"
      >
        <p className="text-muted-foreground text-sm">
          Atenção: Esta é uma área sensível. Faça alterações com cuidado.
        </p>
      </TabsContent>
    </Tabs>
  )
}
