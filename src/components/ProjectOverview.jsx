import { Bookmark, CircleDot, UsersRound } from 'lucide-react'
import { overviewItems } from '../data/portfolio'
import Section from './Section'

function ProjectOverview() {
  return (
    <Section
      id="overview"
      kicker="01 / Project Overview"
      title="项目概览"
      lead="LUMO 将桌面台灯从单一照明设备重新定义为一个低打扰、可陪伴、有节奏的专注入口。"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {overviewItems.map((item, index) => (
          <article key={item.label} className="soft-card hover-lift p-6">
            <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-lumo-fog text-lumo-gold">
              {index === 0 && <Bookmark className="h-5 w-5" />}
              {index === 1 && <UsersRound className="h-5 w-5" />}
              {index > 1 && <CircleDot className="h-5 w-5" />}
            </div>
            <p className="text-sm text-lumo-graphite/60">{item.label}</p>
            <p className="mt-3 text-lg font-semibold leading-7 text-lumo-ink">{item.value}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default ProjectOverview
