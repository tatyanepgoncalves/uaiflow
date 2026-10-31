import { getUser } from '@/services/auth-service'
import Logo from './logo'
import Menu from './menu'
import MenuMobile from './menu-mobile'
import SelectLanguage from './select-language/select-language'
import UserAvatar from './user-avatar'

export default async function HeaderPrivate() {
  const user = await getUser()

  const userId = user?.id ?? ''

  return (
    <header className="flex w-full items-center justify-center bg-background-header p-4 sm:px-6 md:px-8">
      <div className="flex w-full items-center justify-between max-2xl:max-w-7xl">
        <div className="flex items-center gap-6">
          <Logo />
          <Menu />
        </div>

        <div className='flex gap-4 items-center'>

          <SelectLanguage userId={userId} />
          <div className="hidden items-center gap-4 min-[999px]:flex">
            <UserAvatar />
          </div>
          <MenuMobile />
        </div>
        
      </div>
    </header>
  )
}
