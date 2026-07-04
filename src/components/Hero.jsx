import { ArrowDown, LampDesk } from 'lucide-react'
import LampConcept from './LampConcept'

function Hero() {
  return (
    <section id="hero" className="section-shell flex min-h-screen items-center pt-28">
      <div className="grid w-full min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
        <div className="fade-in min-w-0">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-lumo-graphite/10 bg-lumo-paper/70 px-4 py-2 text-sm text-lumo-graphite/70 shadow-line">
            <LampDesk className="h-4 w-4 text-lumo-gold" />
            产品设计作品集单页
          </div>
          <p className="mb-4 text-sm font-medium uppercase text-lumo-gold">Emotional Interactive Desk Lamp</p>
          <h1 className="text-6xl font-semibold leading-none text-lumo-ink sm:text-7xl lg:text-8xl">LUMO</h1>
          <p className="mt-6 max-w-2xl text-2xl font-medium leading-snug text-lumo-graphite sm:text-3xl">
            <span className="block sm:inline">基于专注陪伴体验的</span>
            <span className="block sm:inline">情绪交互台灯设计</span>
          </p>
          <p className="mt-8 max-w-xl text-xl leading-9 text-lumo-graphite/70">让光陪你进入心流</p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium text-lumo-graphite/65">
            <span className="rounded-full border border-lumo-graphite/10 bg-lumo-paper/60 px-4 py-2">产品设计23-02班</span>
            <span className="rounded-full border border-lumo-graphite/10 bg-lumo-paper/60 px-4 py-2">金晓俊 作品</span>
          </div>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#overview"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-lumo-ink px-6 py-3 text-sm font-medium text-lumo-paper transition hover:bg-lumo-graphite"
            >
              查看设计过程
              <ArrowDown className="h-4 w-4" />
            </a>
            <span className="text-sm text-lumo-graphite/60">Research / Interaction / CMF / Product Value</span>
          </div>
        </div>
        <div className="fade-in w-full min-w-0 max-w-full sm:max-w-[500px] lg:justify-self-center" style={{ animationDelay: '120ms' }}>
          <LampConcept />
        </div>
      </div>
    </section>
  )
}

export default Hero
