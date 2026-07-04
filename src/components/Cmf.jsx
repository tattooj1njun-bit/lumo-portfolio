import { Layers3, Palette } from 'lucide-react'
import { lumoImages } from '../data/assets'
import { cmfColors, materials } from '../data/portfolio'
import Section from './Section'

function Cmf() {
  return (
    <Section
      id="cmf"
      kicker="09 / CMF"
      title="CMF 设计"
      lead="以温和中性色为基础，通过浅金细节强化光感与品质感，材质选择强调亲肤、克制与耐用。"
      className="bg-lumo-paper/30"
    >
      <figure className="soft-card mb-8 overflow-hidden">
        <img
          src={lumoImages.cmfBoard}
          alt="LUMO 三种配色与材质样板"
          loading="lazy"
          decoding="async"
          className="max-h-[620px] w-full object-cover object-center"
        />
      </figure>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {cmfColors.map((item) => (
            <article key={item.name} className="soft-card hover-lift overflow-hidden">
              <div className="h-36" style={{ background: item.color }} />
              <div className="p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-5 w-5 rounded-full border"
                    style={{ backgroundColor: item.color, borderColor: item.ring }}
                  />
                  <h3 className="text-xl font-semibold text-lumo-ink">{item.name}</h3>
                </div>
                <p className="leading-7 text-lumo-graphite/70">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="soft-card p-7">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lumo-fog text-lumo-gold">
              <Layers3 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-lumo-gold">Material System</p>
              <h3 className="text-2xl font-semibold text-lumo-ink">材质</h3>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3">
            {materials.map((item) => (
              <div key={item} className="flex items-center gap-4 rounded-lg bg-lumo-fog/70 px-5 py-4">
                <Palette className="h-5 w-5 text-lumo-gold" />
                <span className="font-medium text-lumo-graphite">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

export default Cmf
