function Section({ id, kicker, title, lead, children, className = '' }) {
  return (
    <section id={id} className={`section-shell scroll-mt-24 ${className}`}>
      {(kicker || title || lead) && (
        <div className="mb-10 sm:mb-14">
          {kicker && <p className="section-kicker">{kicker}</p>}
          {title && <h2 className="section-title">{title}</h2>}
          {lead && <p className="section-lead">{lead}</p>}
        </div>
      )}
      {children}
    </section>
  )
}

export default Section
