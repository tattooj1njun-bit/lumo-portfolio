const navItems = [
  { href: '#overview', label: 'Overview' },
  { href: '#insight', label: 'Insight' },
  { href: '#concept', label: 'Concept' },
  { href: '#final-form', label: 'Form' },
  { href: '#features', label: 'Features' },
  { href: '#cmf', label: 'CMF' },
]

function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-lumo-graphite/10 bg-lumo-paper/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#hero" className="flex items-center gap-3 text-sm font-semibold text-lumo-ink">
          <span className="h-2.5 w-2.5 rounded-full bg-lumo-gold shadow-[0_0_18px_rgba(197,166,106,0.75)]" />
          LUMO Portfolio
        </a>
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-lumo-graphite/70 transition hover:bg-lumo-fog hover:text-lumo-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navigation
