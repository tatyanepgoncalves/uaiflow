import DropdownTheme from './dropdown-theme'

export default function PublicHeader() {
  return (
    <header className="absolute top-4 z-50 flex w-full items-center justify-center p-4 sm:px-6 md:px-8">
      <div className="flex w-full items-center justify-end max-2xl:max-w-7xl">
        <div className="max-w-30">
          <DropdownTheme />
        </div>
      </div>
    </header>
  )
}
