import AuthShell from '@/components/public/auth/auth-sheel'
import FormEntrar from '@/components/public/auth/entrar/form-entrar'

export default function Home() {
  return (
    <AuthShell
      description="Continue sua jornada com chunks diários"
      title="Bem-vindo de volta!"
    >
      <FormEntrar />
    </AuthShell>
  )
}
