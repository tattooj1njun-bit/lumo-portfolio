import { Activity, Cable, SunMedium, Timer, Waves } from 'lucide-react'
import { lumoImages } from '../data/assets'
import { features } from '../data/portfolio'
import Section from './Section'

const featureIcons = [Timer, Waves, SunMedium, Activity, Cable]

function CoreFeatures() {
  return (
    <Section
      id="features"
      kicker="07 / Core Features"
      title="核心功能"
      lead="功能围绕“启动专注、维持节奏、减少主动操作、整理桌面”展开，保持低打扰与轻科技感。"
    >
      <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <figure className="soft-card overflow-hidden">
          <img
            src={lumoImages.focusRhythm}
            alt="LUMO 专注模式与光节奏提醒示意图"
            loading="lazy"
            decoding="async"
            className="h-full min-h-[330px] w-full object-cover object-center"
          />
          <figcaption className="border-t border-lumo-graphite/10 bg-lumo-paper/85 px-6 py-4 text-sm text-lumo-graphite/65">
            Focus Flow 与光节奏提醒通过柔和光波表达专注周期，减少声音打断。
          </figcaption>
        </figure>
        <figure className="soft-card overflow-hidden">
          <img
            src={lumoImages.deskIntegration}
            alt="LUMO 桌面整合底座功能示意图"
            loading="lazy"
            decoding="async"
            className="h-full min-h-[330px] w-full object-cover object-center"
          />
          <figcaption className="border-t border-lumo-graphite/10 bg-lumo-paper/85 px-6 py-4 text-sm text-lumo-graphite/65">
            底座整合无线充、磁吸收纳和理线槽，让桌面中心更有秩序。
          </figcaption>
        </figure>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = featureIcons[index]
          const isHero = index === 0
          return (
            <article
              key={feature.title}
              className={`soft-card hover-lift p-6 sm:p-7 ${isHero ? 'lg:col-span-2' : ''}`}
            >
              <div className="mb-10 flex items-start justify-between gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lumo-fog text-lumo-gold">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-lumo-graphite/10 px-4 py-2 text-sm text-lumo-graphite/60">
                  {feature.label}
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-lumo-ink">{feature.title}</h3>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-lumo-graphite/70">{feature.text}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export default CoreFeatures
