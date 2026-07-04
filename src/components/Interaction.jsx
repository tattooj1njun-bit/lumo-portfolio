import { BookOpen, Hand, MousePointerClick, Power, RotateCw, SlidersHorizontal } from 'lucide-react'
import { interactions } from '../data/portfolio'
import Section from './Section'

const interactionIcons = [Power, RotateCw, SlidersHorizontal, MousePointerClick, BookOpen]

function Interaction() {
  return (
    <Section
      id="interaction"
      kicker="08 / Interaction"
      title="交互设计"
      lead="将常用操作集中到单一旋钮，降低学习过程中的主动判断与设备切换。"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="soft-card p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lumo-ink text-lumo-paper">
              <Hand className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-lumo-gold">Control Logic</p>
              <h3 className="text-2xl font-semibold text-lumo-ink">一枚旋钮，多种状态</h3>
            </div>
          </div>
          <div className="mt-9 rounded-lg bg-lumo-fog/70 p-5">
            <div className="mx-auto flex aspect-square max-w-[220px] items-center justify-center rounded-full border border-lumo-gold/30 bg-lumo-paper shadow-soft">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-lumo-ink text-lumo-paper shadow-lift">
                <span className="text-sm font-medium">LUMO Dial</span>
              </div>
            </div>
          </div>
        </div>
        <div className="soft-card overflow-hidden">
          <div className="hidden grid-cols-[1fr_1.4fr] border-b border-lumo-graphite/10 bg-lumo-fog/70 px-6 py-4 text-sm font-medium text-lumo-graphite/65 sm:grid">
            <span>手势</span>
            <span>反馈结果</span>
          </div>
          <div className="divide-y divide-lumo-graphite/10">
            {interactions.map((item, index) => {
              const Icon = interactionIcons[index]
              return (
                <div key={item.gesture} className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-[1fr_1.4fr] sm:items-center">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lumo-fog text-lumo-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-semibold text-lumo-ink">{item.gesture}</span>
                  </div>
                  <p className="text-lg text-lumo-graphite/70">{item.result}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Interaction
