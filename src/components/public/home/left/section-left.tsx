import ChartCurve from './chart-curve/chart-curve'
import HomeText from './home-text/home-text'
import Metods from './metods/metods'

export default function SectionLeft() {
  return (
    <div className="grid w-full max-w-175 grid-cols-1 gap-10">
      <HomeText />
      <Metods />
      <ChartCurve />
    </div>
  )
}
