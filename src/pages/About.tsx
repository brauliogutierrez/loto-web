import { Award, Heart, Leaf, Users } from 'lucide-react'


const values = [
  { icon: Heart, title: 'Pasión por la belleza', desc: 'Cada clienta es única. Escuchamos, asesoramos y creamos resultados personalizados que superan expectativas.' },
  { icon: Leaf, title: 'Productos seleccionados', desc: 'Trabajamos con marcas profesionales y formulaciones respetuosas con la salud de tu piel.' },
  { icon: Award, title: 'Formación continua', desc: 'Nuestro equipo se forma constantemente en las últimas técnicas de estética avanzada y aparatología.' },
  { icon: Users, title: 'Comunidad Estética Loto', desc: 'Más que un centro, somos un espacio de confianza donde relajarse, conectar y cuidarse.' },
]

export default function About() {
  return (
    <main id="main-content">
      {/* Page Hero */}
      <section id="about-hero" style={{
        position: 'relative',
        background: 'url("https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?w=1920&q=85") center/cover no-repeat',
        padding: '200px 24px 140px',
        textAlign: 'center',
        overflow: 'hidden'
      }} aria-label="Encabezado sobre nosotras">
        {/* Soft overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(244,247,244,0.85) 0%, rgba(244,247,244,0.98) 100%)', zIndex: 0 }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '720px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>Nuestra historia</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', fontWeight: 300, color: 'var(--color-charcoal)', lineHeight: 1.15, marginBottom: '24px' }}>
            Más de 14 años ofreciendo<br /><em style={{ color: 'var(--color-rose-dark)', fontStyle: 'italic' }}>bienestar y belleza</em>
          </h1>
          <div className="divider-gold" aria-hidden="true" style={{ margin: '24px auto' }} />
          <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)', lineHeight: 1.8, fontWeight: 400 }}>
            Estética Loto nació en 2012 con una misión clara: crear un espacio donde cada persona se sienta vista, escuchada y completamente cuidada.
          </p>
        </div>
      </section>

      {/* Story */}
      <section id="nuestra-historia" className="section-pad" aria-label="Historia del salón">
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="story-grid">
          <div>
            <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 24px 64px rgba(44,36,32,0.14)', aspectRatio: '4/3' }}>
              <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80" alt="Interior elegante del centro Estética Loto en Breña Alta" width={700} height={525} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div>
            <p style={{ fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>Quiénes somos</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: 'var(--color-charcoal)', marginBottom: '24px' }}>Cuidado personal con la calidez y profesionalidad de siempre</h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-muted)', lineHeight: 1.85, marginBottom: '20px' }}>
              Todo comenzó con Nohemí Pérez, nuestra fundadora, con la visión de traer a Breña Alta una experiencia de estética avanzada y cuidado personal verdaderamente profesional, cercana y personalizada. Desde el primer día, Estética Loto ha sido sinónimo de excelencia y trato familiar.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-muted)', lineHeight: 1.85, marginBottom: '32px' }}>
              Hoy junto con Yeinnys Fernández, CEO de Estética Loto, contamos con un equipo de especialistas tituladas, enfocadas en aparatología estética, tratamientos corporales avanzados, drenajes linfáticos, microblading y cuidado de uñas. Cada una de nosotras aporta una perspectiva única que enriquece la experiencia en nuestro centro.
            </p>
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
              {[['2012', 'Año de fundación'], ['100%', 'Clientes satisfechas'], ['4', 'Especialistas']].map(([num, lbl]) => (
                <div key={lbl}>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--color-rose-dark)', fontWeight: 300 }}>{num}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-muted)', letterSpacing: '0.04em' }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){.story-grid{grid-template-columns:1fr!important;gap:40px!important;}}`}</style>
      </section>

      {/* Values */}
      <section id="valores" className="section-pad" aria-label="Nuestros valores" style={{ background: 'var(--color-blush)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '12px' }}>Lo que nos mueve</p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', color: 'var(--color-charcoal)', marginBottom: '20px' }}>Nuestros valores</h2>
            <div className="divider-gold" aria-hidden="true" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '28px' }}>
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="hover-lift" style={{ background: '#fff', borderRadius: '20px', padding: '36px 28px', boxShadow: '0 4px 20px rgba(44,36,32,0.06)' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg, var(--color-blush), var(--color-gold-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Icon size={22} style={{ color: 'var(--color-rose-dark)' }} aria-hidden="true" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '10px' }}>{title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.75 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
