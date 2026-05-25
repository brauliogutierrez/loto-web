import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const horarios = [
  { dia: 'Lunes – Miércoles', hora: '10:00 – 13:00 / 17:00 – 20:00' },
  { dia: 'Jueves – Viernes', hora: '10:00 – 13:00 / 17:00 – 20:00' },
  { dia: 'Sábado', hora: '10:00 – 14:00' },
  { dia: 'Domingo y festivos', hora: 'Cerrado' },
]

export default function Contact() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section id="contact-hero" style={{ background: 'linear-gradient(135deg, var(--color-blush) 0%, var(--color-cream) 100%)', padding: '160px 24px 80px', textAlign: 'center' }} aria-label="Encabezado contacto">
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>Estamos aquí</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5vw, 3.4rem)', fontWeight: 300, color: 'var(--color-charcoal)', lineHeight: 1.15, marginBottom: '24px' }}>
            Ponte en contacto con nosotros<br /><em style={{ color: 'var(--color-rose-dark)', fontStyle: 'italic' }}>estaremos encantados de atenderte</em>
          </h1>
          <div className="divider-gold" aria-hidden="true" style={{ margin: '24px auto' }} />
        </div>
      </section>

      {/* Content */}
      <section id="contact-body" className="section-pad" style={{ background: 'var(--color-cream)' }} aria-label="Formulario y datos de contacto">
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '64px', alignItems: 'start' }} className="contact-grid">

          {/* Info */}
          <aside aria-label="Información de contacto">
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--color-charcoal)', marginBottom: '32px' }}>Encuéntranos</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', color: 'inherit' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--color-blush), var(--color-gold-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={18} style={{ color: 'var(--color-rose-dark)' }} aria-hidden="true" />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '4px' }}>Teléfonos y WhatsApp</div>
                  <div style={{ fontSize: '0.95rem', color: 'var(--color-charcoal)', fontWeight: 500, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <a href="tel:+34922429910" style={{ textDecoration: 'none', color: 'inherit' }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-rose-dark)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'inherit'}>Fijo: 922 42 99 10</a>
                    <a href="https://wa.me/34608242699" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-rose-dark)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'inherit'}>WhatsApp: 608 24 26 99</a>
                    <a href="https://wa.me/34625792337" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-rose-dark)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'inherit'}>WhatsApp: 625 79 23 37</a>
                  </div>
                </div>
              </div>

              <a href="mailto:info@esteticalotolapalma.es" id="contact-email" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--color-blush), var(--color-gold-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={18} style={{ color: 'var(--color-rose-dark)' }} aria-hidden="true" />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '4px' }}>Email</div>
                  <div style={{ fontSize: '1rem', color: 'var(--color-charcoal)', fontWeight: 500 }}>info@esteticalotolapalma.es</div>
                </div>
              </a>

              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--color-blush), var(--color-gold-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={18} style={{ color: 'var(--color-rose-dark)' }} aria-hidden="true" />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', marginBottom: '4px' }}>Dirección</div>
                  <address style={{ fontStyle: 'normal', fontSize: '0.95rem', color: 'var(--color-charcoal)', fontWeight: 500 }}>C. 30 de Mayo, 26<br />38710 San Pedro, Breña Alta<br />(Santa Cruz de Tenerife)</address>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid var(--color-blush)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Clock size={16} style={{ color: 'var(--color-gold)' }} aria-hidden="true" />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-charcoal)' }}>Horario</span>
              </div>
              {horarios.map(({ dia, hora }) => (
                <div key={dia} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--color-blush)', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--color-muted)' }}>{dia}</span>
                  <span style={{ color: 'var(--color-charcoal)', fontWeight: 500 }}>{hora}</span>
                </div>
              ))}
            </div>

            {/* Map iframe */}
            <div style={{ borderRadius: '16px', overflow: 'hidden', marginTop: '24px', height: '200px', background: 'var(--color-blush)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <iframe
                title="Mapa de Estética Loto en Breña Alta, La Palma"
                src="https://maps.google.com/maps?q=Calle%2030%20de%20Mayo,%2026,%20San%20Pedro,%20Bre%C3%B1a%20Alta,%20Santa%20Cruz%20de%20Tenerife&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%" height="200" style={{ border: 0 }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>

          {/* Booking CTA Section */}
          <div style={{ background: '#fff', borderRadius: '20px', padding: '48px 40px', boxShadow: '0 8px 32px rgba(44,36,32,0.08)', border: '1px solid var(--color-blush)', textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-charcoal)', marginBottom: '16px', fontWeight: 350 }}>Reserva tu Cita Online</h2>
            <p style={{ color: 'var(--color-muted)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '32px' }}>
              En Estética Loto gestionamos todas nuestras citas de forma cómoda e inmediata a través de la plataforma de reservas Fresha. Selecciona tus tratamientos y elige la fecha y hora que mejor te convenga.
            </p>
            <div className="divider-gold" style={{ margin: '0 auto 32px' }} aria-hidden="true" />
            <a
              href="https://www.fresha.com/es/lvp/estetica-loto-calle-30-de-mayo-san-pedro-7xN07q"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: 'var(--color-rose-dark)',
                color: '#fff',
                padding: '16px 40px',
                borderRadius: '50px',
                fontSize: '0.9rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                textDecoration: 'none',
                letterSpacing: '0.08em',
                transition: 'background 0.3s',
                boxShadow: '0 4px 14px rgba(63, 97, 64, 0.3)'
              }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-charcoal)'}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-rose-dark)'}
            >
              Reservar Cita Ahora
            </a>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', marginTop: '24px' }}>
              * Si tienes dudas sobre algún tratamiento o prefieres reservar por teléfono, no dudes en llamarnos o escribirnos por WhatsApp.
            </p>
          </div>
        </div>
        <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>
    </main>
  )
}

