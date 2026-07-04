import { Cable, Clock3, Focus, Sparkles } from 'lucide-react'
import { insights } from '../data/portfolio'
import Section from './Section'

const insightIcons = [Focus, Clock3, Sparkles, Cable]

function UserInsight() {
  return (
    <Section
      id="insight"
      kicker="03 / User Insight"
      title="用户洞察"
      lead="从桌面学习与办公场景出发，设计重点不只在于光线参数，而在于用户如何开始、维持和结束一段专注。"
      className="bg-lumo-paper/30"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {insights.map((item, index) => {
          const Icon = insightIcons[index]
          return (
            <article key={item.title} className="soft-card hover-lift flex min-h-[245px] flex-col p-6">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lumo-fog text-lumo-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm text-lumo-graphite/40">0{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-lumo-ink">{item.title}</h3>
              <p className="mt-4 leading-7 text-lumo-graphite/70">{item.text}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export default UserInsight
