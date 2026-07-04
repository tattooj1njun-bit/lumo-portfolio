import { Lightbulb, MonitorSmartphone, Waves } from 'lucide-react'
import { lumoImages } from '../data/assets'
import Section from './Section'

const backgroundPoints = [
  { icon: Lightbulb, label: '传统指标', text: '亮度、显色指数、调光档位仍然是主流卖点。' },
  { icon: Waves, label: '真实问题', text: '年轻用户更常面对难以进入专注、容易疲劳的体验断点。' },
  { icon: MonitorSmartphone, label: '桌面状态', text: '计时、充电、收纳分散，进一步放大设备杂乱感。' },
]

function Background() {
  return (
    <Section id="background" kicker="02 / Background" title="项目背景">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <figure className="soft-card overflow-hidden">
          <img
            src={lumoImages.studyDesk}
            alt="年轻用户学习办公桌面场景"
            loading="lazy"
            decoding="async"
            className="h-full min-h-[360px] w-full object-cover object-center"
          />
        </figure>
        <div className="grid grid-cols-1 gap-4">
          <div className="rounded-lg border-l-4 border-lumo-gold bg-lumo-paper/70 p-7 shadow-line">
            <p className="text-2xl font-medium leading-10 text-lumo-ink">
              现有台灯更多关注亮度、显色指数、调光档位，但年轻用户真正的问题是难以进入专注、容易疲劳、桌面设备杂乱。
            </p>
            <p className="mt-6 text-lg leading-8 text-lumo-graphite/70">
              因此本项目希望让台灯从“照亮桌面”升级为“陪伴专注”。
            </p>
          </div>
          {backgroundPoints.map((point) => {
            const Icon = point.icon
            return (
              <article key={point.label} className="soft-card flex gap-5 p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lumo-fog text-lumo-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-lumo-ink">{point.label}</h3>
                  <p className="mt-2 leading-7 text-lumo-graphite/70">{point.text}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

export default Background
