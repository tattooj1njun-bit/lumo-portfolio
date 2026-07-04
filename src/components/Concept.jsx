import { LampDesk, Timer, Zap } from 'lucide-react'
import Section from './Section'

function Concept() {
  return (
    <Section id="concept" kicker="05 / Concept" title="产品概念">
      <div className="soft-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="border-b border-lumo-graphite/10 bg-lumo-ink p-8 text-lumo-paper sm:p-10 lg:border-b-0 lg:border-r">
            <p className="text-sm text-lumo-goldSoft">Concept Name</p>
            <h3 className="mt-5 text-5xl font-semibold sm:text-6xl">LUMO</h3>
            <div className="mt-10 grid grid-cols-1 gap-3 text-sm text-lumo-paper/70">
              {[
                ['Light', '以光线变化建立专注节奏'],
                ['Mood', '以低打扰反馈承载情绪状态'],
                ['Order', '以桌面整合减少环境噪音'],
              ].map(([label, text]) => (
                <div key={label} className="flex items-center justify-between rounded-lg border border-lumo-paper/10 px-4 py-3">
                  <span className="font-medium text-lumo-paper">{label}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-8 sm:p-10">
            <p className="text-2xl font-medium leading-10 text-lumo-ink">
              LUMO 是一款帮助年轻用户建立专注节奏的情绪交互台灯。
            </p>
            <p className="mt-6 text-lg leading-9 text-lumo-graphite/70">
              它不只是提供照明，而是通过光线变化、节奏提醒和桌面整合，帮助用户进入更稳定的学习与工作状态。
            </p>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { icon: LampDesk, title: '照明' },
                { icon: Timer, title: '节奏' },
                { icon: Zap, title: '整合' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="rounded-lg bg-lumo-fog/70 p-5">
                    <Icon className="h-6 w-6 text-lumo-gold" />
                    <p className="mt-5 font-semibold text-lumo-ink">{item.title}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Concept
