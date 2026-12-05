export default function NotUserContextSelected() {
  return (
    <section className="flex min-h-[50vh] w-full items-center justify-center p-4">
      <div className="max-w-md space-y-1 text-center">
        <h1 className="font-heading text-heading-primary text-lg font-bold">
          Nenhum contexto selecionado
        </h1>
        <p className="text-description-primary text-sm">
          Selecione um contexto de aprendizado ativo para gerenciar suas metas e
          dificuldades.
        </p>
      </div>
    </section>
  )
}
