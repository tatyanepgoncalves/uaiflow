export default function HeaderText() {
  return (
    <div className="max-w-3xl space-y-2">
      <h1 className="font-heading text-foreground text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
        Meu Perfil &{' '}
        <span className="bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-violet-300">
          Preferências de Aprendizagem
        </span>
      </h1>
      <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
        Gerencie suas informações cadastrais, credenciais de acesso,
        sincronização neural na nuvem e a soberania total dos seus dados de
        linguagem.
      </p>
    </div>
  )
}
