import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { tabsOptionsPerfil } from '@/types/menu'

export default function TabMobile() {
  return (
    <div className="w-full min-[601px]:hidden">
      <TabsList className="h-auto w-full [scrollbar-width:none] justify-start gap-2 overflow-x-auto overflow-y-hidden scroll-smooth p-1.5 [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {tabsOptionsPerfil.map((tab) => {
          const Icon = tab.icon

          return (
            <TabsTrigger
              className={cn(
                'h-10 shrink-0 gap-2 rounded-xl px-3.5 whitespace-nowrap',
                tab.className ?? ''
              )}
              key={tab.title}
              value={tab.title}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" />
              <span>{tab.title}</span>
            </TabsTrigger>
          )
        })}
      </TabsList>
    </div>
  )
}
