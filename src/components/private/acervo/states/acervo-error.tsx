export default function AcervoError() {
  return (
    <section
      className="flex min-h-[50dvh] w-full flex-col items-center justify-center gap-1.5 text-center"
      role="alert"
    >
      <h2 className="text-destructive text-base font-semibold">
        Não foi possível carregar seu acervo
      </h2>
      <p className="text-description-primary text-sm">
        Tente novamente em instantes.
      </p>
    </section>
  )
}
