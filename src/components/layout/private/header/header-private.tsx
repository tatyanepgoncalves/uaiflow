import { getUser } from '@/services/auth-service'
import Logo from './logo'
import Menu from './menu'
import MenuMobile from './menu-mobile'
import SelectLanguage from './select-language/select-language'
import UserAvatar from './user-avatar'

export default async function HeaderPrivate() {
  const user = await getUser()

  const userSlug = user?.slug ?? ''

  return (
    <header className="flex w-full items-center justify-center bg-background-header p-4 sm:px-6 md:px-8">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-1">
          <Logo />

          <Menu />
        </div>

        <div className="flex items-center gap-1">
          <SelectLanguage userSlug={userSlug} />
          <MenuMobile />
          <div className="hidden md:block">
            <UserAvatar />
          </div>
        </div>
      </div>
    </header>
  )
}
