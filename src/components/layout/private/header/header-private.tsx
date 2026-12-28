import { getUser } from '@/services/auth-service'
import Logo from './logo'
import Menu from './menu'
import SelectLanguage from './select-language/select-language'
import UserMenu from './user-menu'

export default async function HeaderPrivate() {
  const user = await getUser()
  const userSlug = user?.slug ?? ''
  const isAdmin = user?.role === 'ADMIN'

  return (
    <header className="bg-background/85 border-border sticky top-0 z-30 w-full border-b p-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo />
          <Menu />
        </div>

        <div className="flex items-center gap-2.5">
          <SelectLanguage userSlug={userSlug} />
          <UserMenu isAdmin={isAdmin} />
        </div>
      </div>
    </header>
  )
}
