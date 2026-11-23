import Image from 'next/image'
import { cn } from '@/lib/utils'
import { METHODS } from './data'

export default function Metods() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {METHODS.map((item) => {
        const Icon = item.image.dark ? (
          <Image
            alt={`Icone de ${item.title}`}
            className="h-6 w-6 shrink-0"
            height={100}
            src={item.image.dark}
            width={100}
          />
        ) : (
          <Image
            alt={`Icone de ${item.title}`}
            className="h-6 w-6 shrink-0"
            height={100}
            src={item.image.light}
            width={100}
          />
        )

        return (
          <div
            className="dark:border-border/12 flex h-60 w-full flex-col justify-between gap-2 rounded-xl p-4 sm:max-w-100 dark:border"
            key={item.title}
          >
            {/* ÍCONE */}
            <div
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-[8px] dark:border',
                item.image.className
              )}
            >
              {Icon}
            </div>

            {/* TÍTULO & DESCRIÇÃO */}
            <div className="space-y-1.75">
              <h3 className="text-text-foreground text-lg font-semibold">
                {item.title}
              </h3>
              <p className="text-text-tertiary lg:text-md text-xs leading-5 md:text-sm">
                {item.description}
              </p>
            </div>

            {/* ICON & INFO */}
            <div className={cn('flex items-center gap-2', item.info.className)}>
              {item.info.icon.dark ? (
                <Image
                  alt={`Icone de ${item.title}`}
                  className="hidden h-4 w-4 dark:block"
                  height={100}
                  src={item.info.icon.dark}
                  width={100}
                />
              ) : (
                <Image
                  alt={`Icone de ${item.title}`}
                  className="block h-4 w-4"
                  height={100}
                  src={item.info.icon.light}
                  width={100}
                />
              )}

              <p className="text-[11px] leading-3.5 font-medium">
                {item.info.text}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
