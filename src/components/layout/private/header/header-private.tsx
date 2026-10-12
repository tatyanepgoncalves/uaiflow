import Logo from './logo'
import Menu from './menu'

export default function HeaderPrivate() {
  return (
    <header className="flex w-full items-center justify-center bg-background-header p-4 sm:px-6 md:px-8">
      <div className="w-full max-2xl:max-w-7xl">
        <div className="flex items-center gap-6">
          <Logo />
          <Menu />
        </div>
      </div>
    </header>
  )
}
