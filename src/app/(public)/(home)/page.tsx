import SectionLeft from '@/components/public/home/left/section-left'
import SectionRight from '@/components/public/home/section-right'

export default function Home() {
  return (
    <section className="flex w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full flex-col items-center justify-center gap-10 max-[1600px]:max-w-350 md:flex-row md:justify-between">
        <SectionLeft />
        <SectionRight />
      </div>
    </section>
  )
}
