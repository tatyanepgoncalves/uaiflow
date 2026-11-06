import Link from 'next/link'

export default function FooterPrivate() {
  const year = new Date().getFullYear()

  return (
    <footer className="flex w-full items-center justify-center border-[#EAE6F8] border-t bg-footer p-4 shadow-md sm:px-6 md:px-8 dark:border-[#b892ff]/14">
      <div className="flex w-full flex-col items-center justify-between gap-1 max-2xl:max-w-7xl md:flex-row">
        <Link
          className="font-bold font-heading text-footer-text-primary text-lg md:text-xl"
          href="/dashboard"
        >
          UAIFlow
        </Link>

        <div>
          <p className="font-light text-footer-text-secondary text-xs dark:text-zinc-400">
            © {year} UAIFlow. Aquisição neuro-otimizada de idiomas.
          </p>
        </div>
      </div>
    </footer>
  )
}
