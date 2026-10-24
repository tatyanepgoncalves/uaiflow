import ThemeConfig from '../private/header/theme-config'

export default function PublicHeader() {
  return (
    <header className="flex w-full items-center justify-center p-2 sm:px-6 md:px-8">
      <div className="flex w-full items-center justify-end max-2xl:max-w-7xl">
        <ThemeConfig className="max-w-50" text="sr-only" />
      </div>
    </header>
  )
}
