export default function HeaderText() {
  return (
    <div className="w-full max-w-3xl min-w-0 space-y-2">
      <h1 className="font-heading text-foreground min-w-0 text-xl font-extrabold tracking-tight wrap-break-word sm:text-3xl lg:text-4xl">
        Meu Perfil &amp;{' '}
        <span className="bg-linear-to-r from-purple-600 to-violet-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-violet-300">
          Preferências de Aprendizagem
        </span>
      </h1>
      <p className="text-muted-foreground min-w-0 text-sm leading-relaxed wrap-break-word sm:text-base">
        Gerencie suas informações cadastrais, credenciais de acesso,
        sincronização neural na nuvem e a soberania total dos seus dados de
        linguagem.
      </p>
    </div>
  )
}
