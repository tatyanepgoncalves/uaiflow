import AuthShell from '@/components/public/auth/auth-sheel'
import FormCadastrar from '@/components/public/auth/cadastrar/form-cadastrar'

export default function Cadastrar() {
  return (
    <AuthShell
      description="Aprenda idiomas naturalmente com frases do dia a dia"
      title="Crie sua conta"
    >
      <FormCadastrar />
    </AuthShell>
  )
}
