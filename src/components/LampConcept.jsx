import { lumoImages } from '../data/assets'

function LampConcept() {
  return (
    <div className="relative mx-auto w-[calc(100vw-40px)] max-w-full sm:w-full sm:max-w-[460px] xl:max-w-[500px]">
      <div className="soft-card relative aspect-[4/5] overflow-hidden bg-lumo-paper">
        <img
          src={lumoImages.finalLamp}
          alt="LUMO 最终台灯造型图"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-lumo-paper/15 via-transparent to-lumo-ink/20" />
        <div className="absolute left-6 top-6 rounded-full border border-lumo-graphite/10 bg-lumo-paper/80 px-4 py-2 text-xs font-medium text-lumo-graphite/70 backdrop-blur sm:left-8 sm:top-8">
          Final Product Render
        </div>
        <div className="absolute right-6 top-6 h-12 w-12 rounded-full border border-lumo-gold/30 bg-lumo-goldSoft/40 backdrop-blur sm:right-8 sm:top-8" />
        <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-2 text-xs text-lumo-graphite/65 sm:bottom-8 sm:left-8 sm:right-8 sm:gap-3">
          {['25min', 'Warm 3200K', 'Desk Hub'].map((item) => (
            <span
              key={item}
              className="rounded-full border border-lumo-graphite/10 bg-lumo-paper/80 px-2 py-2 text-center backdrop-blur sm:px-3"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LampConcept
