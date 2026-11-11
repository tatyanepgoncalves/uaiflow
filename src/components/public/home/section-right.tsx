import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import FormCadastrar from './left/auth/form-cadastrar'
import FormEntrar from './left/auth/form-entrar'

export default function SectionRight() {
  return (
    <Card className="h-fit w-full rounded-md border border-border/12 p-6 shadow-lg md:p-10 lg:max-w-xl">
      <Tabs className="space-y-4" defaultValue="entrar">
        <TabsList className="w-full">
          <TabsTrigger value="entrar">Entrar na conta</TabsTrigger>
          <TabsTrigger value="cadastrar">Criar conta</TabsTrigger>
        </TabsList>

        <TabsContent value="entrar">
          <FormEntrar />
        </TabsContent>
        <TabsContent value="cadastrar">
          <FormCadastrar />
        </TabsContent>
      </Tabs>
    </Card>
  )
}
