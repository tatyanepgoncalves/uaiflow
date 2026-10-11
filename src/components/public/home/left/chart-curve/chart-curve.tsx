import Image from 'next/image'
import Chart from '@/assets/chart/chart-curve.svg'
import ChartDark from '@/assets/chart/chart-curve-dark.svg'

export default function ChartCurve() {
  return (
    <div>
      <Image
        alt="Chart Curve"
        className="block dark:hidden"
        height={200}
        src={Chart}
        width={800}
      />
      <Image
        alt="Chart Curve Dark"
        className="hidden dark:block"
        height={200}
        src={ChartDark}
        width={800}
      />
    </div>
  )
}
