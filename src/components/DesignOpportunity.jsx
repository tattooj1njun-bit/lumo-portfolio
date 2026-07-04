import { Workflow } from 'lucide-react'
import { opportunities } from '../data/portfolio'
import Section from './Section'

function DesignOpportunity() {
  return (
    <Section
      id="opportunity"
      kicker="04 / Design Opportunity"
      title="设计机会点"
      lead="将洞察转化为 How Might We 问题，帮助方案从功能堆叠回到体验目标。"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {opportunities.map((item, index) => (
          <article
            key={item}
            className="group soft-card hover-lift flex items-start gap-5 p-6 sm:p-7"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lumo-ink text-lumo-paper transition group-hover:bg-lumo-gold">
              <Workflow className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-lumo-gold">How Might We / 0{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold leading-8 text-lumo-ink">{item}</h3>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default DesignOpportunity
