import { LineChart, Smartphone, UsersRound } from 'lucide-react'
import { values } from '../data/portfolio'
import Section from './Section'

const valueIcons = [UsersRound, Smartphone, LineChart]

function ProductValue() {
  return (
    <Section
      id="value"
      kicker="10 / Product Value"
      title="产品价值"
      lead="LUMO 的价值不在于继续增加照明参数，而是让光成为专注行为与桌面秩序之间的柔和连接。"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {values.map((item, index) => {
          const Icon = valueIcons[index]
          return (
            <article key={item.title} className="soft-card hover-lift p-7">
              <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-full bg-lumo-ink text-lumo-paper">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-semibold text-lumo-ink">{item.title}</h3>
              <p className="mt-5 text-lg leading-8 text-lumo-graphite/70">{item.text}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export default ProductValue
