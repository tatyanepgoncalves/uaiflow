import { Carousel, CarouselContent } from '@/components/ui/carousel'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { tabsOptionsPerfil } from '@/types/menu'

export default function TabMobile() {
  return (
    <Carousel className="w-full min-[601px]:hidden">
      <CarouselContent className="my-2 ml-0">
        <TabsList className="w-full justify-start gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden">
          {tabsOptionsPerfil.map((tab) => {
            const Icon = tab.icon

            return (
              <TabsTrigger
                className={cn(
                  'h-10 w-auto flex-none gap-2 rounded-xl px-3.5',
                  tab.className ?? ''
                )}
                key={tab.title}
                value={tab.title}
              >
                <Icon aria-hidden="true" className="size-4 shrink-0" />
                <span className="whitespace-nowrap">{tab.title}</span>
              </TabsTrigger>
            )
          })}
        </TabsList>
      </CarouselContent>
    </Carousel>
  )
}
