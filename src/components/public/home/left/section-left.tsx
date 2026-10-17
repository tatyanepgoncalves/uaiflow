import HomeText from './home-text/home-text'
import Metods from './metods/metods'

export default function SectionLeft() {
  return (
    <div className="flex w-full max-w-300 flex-col gap-8">
      <HomeText />
      <Metods />
    </div>
  )
}
