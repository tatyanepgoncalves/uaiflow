import { Carousel, CarouselContent } from '@/components/ui/carousel'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { tabsOptionsPerfil } from '@/types/menu'

export default function TabMobile() {
  return (
    <Carousel className="w-full min-[601px]:hidden">
      <CarouselContent className="my-5 ml-0">
        <TabsList className="w-full justify-start gap-2 [&::-webkit-scrollbar]:hidden">
          {tabsOptionsPerfil.map((tab) => {
            const Icon = tab.icon

            return (
              <TabsTrigger
                className={cn(
                  'w-auto flex-none gap-2 px-3',
                  tab.className ?? ''
                )}
                key={tab.title}
                value={tab.title}
              >
                <Icon aria-hidden="true" className="size-4" />
                <span className="whitespace-nowrap">{tab.title}</span>
              </TabsTrigger>
            )
          })}
        </TabsList>
      </CarouselContent>
    </Carousel>
  )
}
