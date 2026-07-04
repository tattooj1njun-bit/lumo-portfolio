import { CircleDot, LampDesk, SlidersHorizontal } from 'lucide-react'
import { lumoImages } from '../data/assets'
import Section from './Section'

const formNotes = [
  {
    icon: LampDesk,
    title: '半球柔光灯罩',
    text: '以柔和穹顶形态承载情绪光效，弱化传统台灯的机械感。',
  },
  {
    icon: SlidersHorizontal,
    title: '金色实体旋钮',
    text: '把开关、亮度、色温与专注模式集中到一个低学习成本的控制点。',
  },
  {
    icon: CircleDot,
    title: '一体化椭圆底座',
    text: '将无线充、磁吸收纳与理线槽整合进同一个桌面中心。',
  },
]

function FinalForm() {
  return (
    <Section
      id="final-form"
      kicker="06 / Final Form"
      title="最终造型图"
      lead="最终方案以柔和的半球灯罩、克制的深色支撑杆和浅金控制细节形成识别点，在温暖感与轻科技感之间取得平衡。"
      className="bg-lumo-paper/30"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
        <figure className="soft-card overflow-hidden">
          <img
            src={lumoImages.finalLamp}
            alt="LUMO 最终台灯造型渲染图"
            loading="lazy"
            decoding="async"
            className="h-full min-h-[420px] w-full object-cover object-center"
          />
        </figure>
        <div className="grid grid-cols-1 gap-4">
          {formNotes.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="soft-card p-6">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-lumo-fog text-lumo-gold">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-lumo-ink">{item.title}</h3>
                <p className="mt-3 leading-7 text-lumo-graphite/70">{item.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

export default FinalForm
