import HomeText from './home-text/home-text'
import Metods from './metods/metods'

export default function SectionLeft() {
  return (
    <div className="grid w-full grid-cols-1 gap-10">
      <HomeText />
      <Metods />
    </div>
  )
}
