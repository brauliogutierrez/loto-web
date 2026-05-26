import { Link, useLocation } from 'react-router-dom'
import { Phone, MapPin } from 'lucide-react'
import lotoLogo from '../assets/loto.png'
import logoFacebook from '../assets/LogoFacebook.webp'
import logoIG from '../assets/LogoIG.webp'

export default function Footer() {
  const year = new Date().getFullYear()
  const location = useLocation()

  return (
    <footer role="contentinfo" style={{ background: 'var(--color-charcoal)', color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '72px 24px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '48px', marginBottom: '56px' }}>

          {/* Brand */}
          <div>
            <Link
              to="/"
              aria-label="Estética Loto — Ir a inicio"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '16px', textDecoration: 'none', color: '#fff' }}
              onClick={() => {
                if (location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
            >
              <img src={lotoLogo} alt="" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fff', letterSpacing: '0.04em' }}>Estética Loto</span>
            </Link>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.8, maxWidth: '240px' }}>
              Tu centro de estética avanzada y bienestar en Breña Alta. Tratamientos personalizados para realzar tu belleza natural.
            </p>
            <div style={{ display: 'flex', gap: '16px', marginTop: '24px', alignItems: 'center' }}>
              <a href="https://www.instagram.com/estetica_loto/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Estética Loto" style={{ transition: 'transform 0.2s', display: 'inline-block' }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.15)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'}>
                <img src={logoIG} alt="Instagram" style={{ width: '26px', height: '26px', objectFit: 'contain' }} />
              </a>
              <a href="https://www.facebook.com/esteticalotolapalma" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Estética Loto" style={{ transition: 'transform 0.2s', display: 'inline-block' }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.15)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'}>
                <img src={logoFacebook} alt="Facebook" style={{ width: '26px', height: '26px', objectFit: 'contain' }} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Navegación del pie de página">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#fff', marginBottom: '20px', fontWeight: 400 }}>Navegación</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { to: '/', label: 'Inicio' },
                { to: '/nosotras', label: 'Nosotras' },
                { to: '/servicios', label: 'Servicios' },
                { to: '/servicios-hombres', label: 'Servicios Hombres' },
                { to: '/contacto', label: 'Contacto' },
              ].map(({ to, label }) => {
                const active = location.pathname === to
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-gold)'}
                      onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.7)'}
                      onClick={() => {
                        if (active) {
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }
                      }}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#fff', marginBottom: '20px', fontWeight: 400 }}>Servicios</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Tratamientos Faciales', 'Tratamientos Corporales', 'Estética Avanzada', 'Manicura & Pedicura', 'Maquillaje Profesional', 'Barbería & Cuidado Masculino'].map(s => (
                <li key={s} style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <address style={{ fontStyle: 'normal' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: '#fff', marginBottom: '20px', fontWeight: 400 }}>Contacto</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <a href="tel:+34922429910" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-gold)'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.7)'}
              >
                <Phone size={15} aria-hidden="true" /> Fijo: 922 42 99 10
              </a>
              <a href="https://wa.me/34608242699" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-gold)'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.7)'}
              >
              </a>
              <a href="https://wa.me/34625792337" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-gold)'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.7)'}
              >
                <Phone size={15} aria-hidden="true" /> WhatsApp: 625 79 23 37
              </a>
              <p style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem' }}>
                <MapPin size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                C. 30 de Mayo, 26, 38710 San Pedro, Breña Alta (Santa Cruz de Tenerife)
              </p>
            </div>
          </address>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '28px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)' }}>
          <p>© {year} Estética Loto. Todos los derechos reservados.</p>
          <p>Asociado a <a href="https://pymesbalta.org/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>PYMESBALTA</a> | Cita online en <a href="https://www.fresha.com/es/lvp/estetica-loto-calle-30-de-mayo-san-pedro-7xN07q" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>Fresha</a></p>
        </div>
      </div>
    </footer>
  )
}
