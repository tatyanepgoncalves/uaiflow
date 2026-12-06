import { getUser } from '@/services/auth-service'
import Logo from './logo'
import Menu from './menu'
import SelectLanguage from './select-language/select-language'
import UserMenu from './user-menu'

export default async function HeaderPrivate() {
  const user = await getUser()
  const userSlug = user?.slug ?? ''

  return (
    <header className="bg-background-header w-full p-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo />
          <Menu />
        </div>

        <div className="flex items-center gap-2">
          <SelectLanguage userSlug={userSlug} />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}
