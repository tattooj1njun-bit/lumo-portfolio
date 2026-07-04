import { Sparkles } from 'lucide-react'

function FinalSummary() {
  return (
    <section id="summary" className="px-5 pb-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl rounded-lg bg-lumo-ink p-8 text-lumo-paper shadow-soft sm:p-12 lg:p-16">
        <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-lumo-goldSoft/20 text-lumo-goldSoft">
          <Sparkles className="h-6 w-6" />
        </div>
        <p className="section-kicker text-lumo-goldSoft">11 / Final Summary</p>
        <h2 className="max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">设计总结</h2>
        <p className="mt-8 max-w-4xl text-xl leading-10 text-lumo-paper/80">
          LUMO 并不是一盏功能更多的台灯，而是一种更温柔的桌面专注陪伴方式。它试图通过光的节奏帮助用户建立秩序，让桌面照明从功能工具转变为情绪体验的一部分。
        </p>
      </div>
    </section>
  )
}

export default FinalSummary
