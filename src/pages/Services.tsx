import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

type Category = 'todos' | 'facial' | 'corporal' | 'estetica-avanzada' | 'unas' | 'maquillaje'

interface Service {
  id: string
  category: Category
  name: string
  desc: string
  price: string
  duration: string
  resumen: string
  procedimiento: string[]
  tag?: string
}

const services: Service[] = [
  {
    id: 'svc-facial-higiene',
    category: 'facial',
    name: 'Higiene facial profunda',
    desc: 'Limpieza de cutis con peeling ultrasónico, extracción, mascarilla personalizada y masaje facial relajante.',
    price: '35€',
    duration: '50 min',
    resumen: 'Limpieza purificante integral para eliminar células muertas, toxinas, exceso de sebo y puntos negros, devolviendo la luminosidad, equilibrio y frescura natural al rostro.',
    procedimiento: [
      'Desmaquillado e higiene facial preparatoria.',
      'Exfoliación suave según el tipo de piel.',
      'Aplicación de vapor o loción ablandadora.',
      'Peeling ultrasónico y extracción manual de impurezas.',
      'Mascarilla calmante y nutritiva personalizada.',
      'Masaje facial relajante final con crema protectora.'
    ]
  },
  {
    id: 'svc-facial-radio',
    category: 'facial',
    name: 'Radiofrecuencia anti-edad',
    desc: 'Tratamiento rejuvenecedor que estimula la producción de colágeno natural. Difumina arrugas y aporta luminosidad.',
    price: '50€',
    duration: '60 min',
    tag: 'Más popular',
    resumen: 'Terapia de rejuvenecimiento no invasiva que utiliza calor intradérmico para contraer las fibras de colágeno y estimular la síntesis de nuevas fibras, logrando un efecto tensor e iluminador inmediato.',
    procedimiento: [
      'Limpieza y tonificación del cutis.',
      'Aplicación de gel conductor específico.',
      'Aplicación controlada de radiofrecuencia con el manípulo.',
      'Retirada de gel y aplicación de concentrado tensor.',
      'Masaje facial reafirmante.'
    ]
  },
  {
    id: 'svc-facial-hidra',
    category: 'facial',
    name: 'Hidratación intensiva',
    desc: 'Tratamiento restaurador con ampollas de ácido hialurónico y vitaminas para pieles deshidratadas.',
    price: '40€',
    duration: '50 min',
    resumen: 'Tratamiento de nutrición celular profunda diseñado para recuperar los niveles óptimos de agua en la piel, reforzando la barrera cutánea frente a agresiones externas.',
    procedimiento: [
      'Limpieza suave con leche limpiadora.',
      'Exfoliación enzimática delicada.',
      'Aplicación de viales de ácido hialurónico de bajo peso molecular.',
      'Mascarilla hidroplástica ultra-hidratante de alginatos.',
      'Crema hidratante final y protección solar.'
    ]
  },
  {
    id: 'svc-corp-preso',
    category: 'corporal',
    name: 'Presoterapia',
    desc: 'Mejora la circulación de retorno, combate la retención de líquidos y alivia la sensación de piernas cansadas.',
    price: '25€',
    duration: '45 min',
    resumen: 'Masaje neumático secuencial mediante compresión y descompresión que estimula el drenaje linfático, promoviendo la eliminación de toxinas y aliviando piernas pesadas.',
    procedimiento: [
      'Colocación del traje de presoterapia (botas, fajín).',
      'Selección del programa adaptado a la circulación del cliente.',
      'Sesión de inflado y desinflado progresivo (30-40 min).',
      'Descalzado y aplicación de gel frío reactivador mediante masaje suave.'
    ]
  },
  {
    id: 'svc-corp-masaje',
    category: 'corporal',
    name: 'Masaje relajante corporal',
    desc: 'Masaje de cuerpo completo con aceites esenciales para aliviar tensiones musculares y estrés.',
    price: '40€',
    duration: '50 min',
    resumen: 'Terapia manual holística orientada a destensar las fibras musculares, disminuir los niveles de estrés y equilibrar la energía corporal mediante aceites calientes.',
    procedimiento: [
      'Acomodación en camilla en un ambiente de luz suave y aromaterapia.',
      'Aplicación de aceites esenciales templados en la piel.',
      'Masaje con pases largos, amasamientos suaves y presiones controladas en espalda, hombros, piernas y brazos.',
      'Estiramientos suaves finales.'
    ]
  },
  {
    id: 'svc-corp-madero',
    category: 'corporal',
    name: 'Maderoterapia / Reductor',
    desc: 'Masaje manual profundo y con rodillos de madera para remodelar, drenar y reducir celulitis.',
    price: '45€',
    duration: '50 min',
    tag: 'Bestseller',
    resumen: 'Tratamiento corporal que emplea utensilios de madera anatómicamente diseñados para intensificar la descomposición de grasa localizada, activar la microcirculación y reafirmar.',
    procedimiento: [
      'Masaje manual preparatorio con aceite reductor.',
      'Maniobras con rodillo estriado y mazorca para remover grasa.',
      'Moldeado mediante copa sueca para movilizar adipocitos.',
      'Drenaje con tabla moldeadora hacia los ganglios linfáticos.'
    ]
  },
  {
    id: 'svc-avanzada-ipl',
    category: 'estetica-avanzada',
    name: 'Fotodepilación IPL',
    desc: 'Depilación de larga duración mediante luz pulsada de última generación, segura y eficaz para todo tipo de piel.',
    price: 'Desde 20€',
    duration: 'Variable',
    resumen: 'Tratamiento de eliminación progresiva del vello mediante luz pulsada intensa, que ataca la melanina del folículo piloso para debilitarlo e inhibir el crecimiento futuro.',
    procedimiento: [
      'Rasurado e higiene de la zona a tratar.',
      'Aplicación de gel conductor refrigerante.',
      'Disparos sucesivos de luz pulsada calibrados al fototipo.',
      'Retirada de gel y aplicación de loción regeneradora de Aloe Vera.'
    ]
  },
  {
    id: 'svc-avanzada-radio',
    category: 'estetica-avanzada',
    name: 'Radiofrecuencia corporal',
    desc: 'Combate la flacidez cutánea y reafirma los tejidos en abdomen, muslos o brazos mediante calor térmico.',
    price: '45€',
    duration: '50 min',
    resumen: 'Aplicación de ondas electromagnéticas de alta frecuencia para calentar las capas profundas de la dermis corporal, promoviendo la retracción de tejidos y reduciendo la flacidez.',
    procedimiento: [
      'Marcaje y limpieza de la zona corporal elegida.',
      'Aplicación de gel conductor.',
      'Pasadas circulares y lineales continuas con el electrodo activo.',
      'Monitoreo de temperatura en tiempo real para máxima seguridad.',
      'Limpieza y aplicación de crema reafirmante.'
    ]
  },
  {
    id: 'svc-avanzada-micro',
    category: 'estetica-avanzada',
    name: 'Microblading cejas',
    desc: 'Técnica de maquillaje semipermanente pelo a pelo para unas cejas perfectamente diseñadas, densas y naturales.',
    price: '180€',
    duration: '120 min',
    tag: 'Exclusivo',
    resumen: 'Diseño semipermanente de cejas realizado a mano alzada con una pluma metálica especial. Permite trazar líneas ultra finas que imitan el vello real para dar forma, densidad y color.',
    procedimiento: [
      'Estudio visajista del rostro y diseño previo a lápiz.',
      'Elección del pigmento hipoalergénico exacto.',
      'Trazado pelo a pelo en la capa basal de la epidermis con aguja estéril.',
      'Aplicación de mascarilla de pigmento final.',
      'Instrucciones de cuidado posterior (retoque en 30 días).'
    ]
  },
  {
    id: 'svc-unas-semi',
    category: 'unas',
    name: 'Manicura semipermanente',
    desc: 'Cuidado completo de uñas y cutículas con esmaltado semipermanente de larga duración y brillo impecable.',
    price: '20€',
    duration: '45 min',
    resumen: 'Servicio de manicura profesional que incluye el embellecimiento de la uña natural y la aplicación de esmalte en gel con curado en lámpara LED, ofreciendo durabilidad de 2 a 3 semanas.',
    procedimiento: [
      'Retirada de esmalte anterior.',
      'Limado, dar forma a la uña y tratamiento de cutículas.',
      'Aplicación de deshidratador y base de adherencia.',
      'Aplicación de dos capas de color y capa final de brillo (top coat).',
      'Secado en cabina LED y masaje hidratante de cutículas.'
    ]
  },
  {
    id: 'svc-unas-pedi',
    category: 'unas',
    name: 'Pedicura Spa completa',
    desc: 'Baño de pies relajante, exfoliación profunda, retirada de durezas, masaje hidratante y esmaltado semipermanente.',
    price: '30€',
    duration: '60 min',
    tag: 'Recomendado',
    resumen: 'Ritual relajante y de salud para los pies que incluye el limado de uñas, eliminación de durezas y callosidades, exfoliación, hidratación profunda con masaje y esmaltado semipermanente.',
    procedimiento: [
      'Baño de pies en agua templada con sales y aceites.',
      'Corte, limado de uñas y limpieza de cutículas.',
      'Tratamiento intensivo de durezas con torno y limas profesionales.',
      'Exfoliación spa y aplicación de mascarilla nutritiva.',
      'Masaje relajante podal y esmaltado de uñas con secado LED.'
    ]
  },
  {
    id: 'svc-maq-social',
    category: 'maquillaje',
    name: 'Maquillaje de día / evento',
    desc: 'Realza tus rasgos con un maquillaje natural y de larga duración, ideal para bautizos, comuniones o eventos.',
    price: '30€',
    duration: '40 min',
    resumen: 'Diseño de maquillaje social y fresco, enfocado en corregir imperfecciones menores y resaltar las facciones de manera sutil pero duradera.',
    procedimiento: [
      'Limpieza y preparación de la piel con crema hidratante.',
      'Aplicación de prebase alisadora y base de cobertura ligera.',
      'Corrección de imperfecciones y contorneado suave.',
      'Sombreado sutil de ojos, colorete y labial hidratante.',
      'Sellado final con bruma fijadora.'
    ]
  },
  {
    id: 'svc-maq-novia',
    category: 'maquillaje',
    name: 'Maquillaje de novia',
    desc: 'Servicio premium que incluye asesoramiento de diseño, prueba de maquillaje y el maquillaje del gran día.',
    price: '70€',
    duration: '90 min',
    tag: 'Exclusivo',
    resumen: 'Servicio de maquillaje nupcial integral diseñado para resistir las emociones del evento, lucir impecable en fotografía/vídeo de alta definición y armonizar con el vestido y peinado.',
    procedimiento: [
      'Prueba de maquillaje previa para definir tonalidades y estilo.',
      'Tratamiento flash preparador de la piel el día del evento.',
      'Aplicación de base de larga duración con técnicas de fijación avanzadas.',
      'Maquillaje de ojos (incluye pestañas individuales si se desea) y labios.',
      'Fijador profesional de alta resistencia.'
    ]
  }
]

const categories: { value: Category; label: string }[] = [
  { value: 'todos', label: 'Todos los servicios' },
  { value: 'facial', label: 'Facial' },
  { value: 'corporal', label: 'Corporal' },
  { value: 'estetica-avanzada', label: 'Estética Avanzada' },
  { value: 'unas', label: 'Manicura & Pedicura' },
  { value: 'maquillaje', label: 'Maquillaje' },
]

export default function Services() {
  const [active, setActive] = useState<Category>('todos')
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const filtered = active === 'todos' ? services : services.filter(s => s.category === active)

  return (
    <main id="main-content">
      {/* Hero */}
      <section id="services-hero" style={{
        position: 'relative',
        background: 'url("https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920&q=85") center/cover no-repeat',
        padding: '200px 24px 140px',
        textAlign: 'center',
        overflow: 'hidden'
      }} aria-label="Encabezado de servicios">
        {/* Soft overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(244,247,244,0.85) 0%, rgba(244,247,244,0.98) 100%)', zIndex: 0 }} />
        
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '640px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>Carta de servicios</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5vw, 3.4rem)', fontWeight: 300, color: 'var(--color-charcoal)', lineHeight: 1.15, marginBottom: '24px' }}>
            Cada tratamiento,<br /><em style={{ color: 'var(--color-rose-dark)', fontStyle: 'italic' }}>una experiencia única</em>
          </h1>
          <div className="divider-gold" aria-hidden="true" style={{ margin: '24px auto' }} />
          <p style={{ fontSize: '1.05rem', color: 'var(--color-charcoal)', lineHeight: 1.8, fontWeight: 400 }}>Descubre nuestra carta completa de servicios. Todos nuestros tratamientos incluyen consulta personalizada y productos de primera calidad.</p>
        </div>
      </section>

      {/* Filter tabs */}
      <section id="services-filter" style={{ background: '#fff', padding: '0 24px', boxShadow: '0 2px 16px rgba(44,36,32,0.06)', position: 'sticky', top: '72px', zIndex: 50 }} aria-label="Filtro de categorías">
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '0', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {categories.map(({ value, label }) => (
            <button
              key={value}
              id={`filter-${value}`}
              onClick={() => setActive(value)}
              aria-pressed={active === value}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '20px 24px',
                fontSize: '0.85rem', fontWeight: 500, letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
                color: active === value ? 'var(--color-rose-dark)' : 'var(--color-muted)',
                borderBottom: active === value ? '2px solid var(--color-rose-dark)' : '2px solid transparent',
                transition: 'color 0.25s, border-color 0.25s',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Services grid */}
      <section id="services-grid" className="section-pad" aria-label={`Servicios: ${categories.find(c => c.value === active)?.label}`} style={{ background: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {filtered.map((service) => {
              const { id, name, desc, duration, tag } = service
              return (
                <article key={id} id={id} className="hover-lift" style={{ background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 20px rgba(44,36,32,0.06)', border: '1px solid var(--color-blush)', position: 'relative', overflow: 'hidden' }}>
                  {tag && (
                    <span style={{ position: 'absolute', top: '16px', right: '16px', background: 'var(--color-gold)', color: '#fff', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', padding: '3px 10px', borderRadius: '50px', textTransform: 'uppercase' }}>{tag}</span>
                  )}
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '10px', paddingRight: tag ? '80px' : '0' }}>{name}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '20px' }}>{desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--color-blush)', paddingTop: '16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <a
                        href="https://www.fresha.com/es/lvp/estetica-loto-calle-30-de-mayo-san-pedro-7xN07q"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: 'var(--color-rose-dark)',
                          color: '#fff',
                          padding: '8px 18px',
                          borderRadius: '50px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          textDecoration: 'none',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-charcoal)'}
                        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-rose-dark)'}
                      >
                        Reservar
                      </a>
                      <button
                        onClick={() => setSelectedService(service)}
                        style={{
                          background: 'transparent',
                          border: '1px solid var(--color-rose-dark)',
                          color: 'var(--color-rose-dark)',
                          padding: '8px 18px',
                          borderRadius: '50px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => {
                          const el = e.currentTarget as HTMLButtonElement;
                          el.style.background = 'var(--color-rose-dark)';
                          el.style.color = '#fff';
                        }}
                        onMouseLeave={e => {
                          const el = e.currentTarget as HTMLButtonElement;
                          el.style.background = 'transparent';
                          el.style.color = 'var(--color-rose-dark)';
                        }}
                      >
                        Info
                      </button>
                    </div>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--color-muted)' }}>
                      <ChevronDown size={14} aria-hidden="true" /> {duration}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Modal de información de servicio */}
      {selectedService && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(25, 36, 25, 0.6)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px',
        }} onClick={() => setSelectedService(null)}>
          <div style={{
            background: '#fff',
            borderRadius: '20px',
            padding: '36px',
            maxWidth: '550px',
            width: '100%',
            boxShadow: '0 24px 64px rgba(0,0,0,0.15)',
            border: '1px solid var(--color-blush)',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto'
          }} onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelectedService(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: 'var(--color-muted)',
                lineHeight: 1
              }}
              aria-label="Cerrar modal"
            >
              &times;
            </button>
            
            <span style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '8px'
            }}>
              {categories.find(c => c.value === selectedService.category)?.label}
            </span>
            
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.75rem',
              color: 'var(--color-charcoal)',
              marginBottom: '16px',
              fontWeight: 350
            }}>
              {selectedService.name}
            </h2>
            
            <div className="divider-gold" style={{ margin: '16px 0 24px' }} />
            
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--color-charcoal)', marginBottom: '8px', letterSpacing: '0.05em' }}>
                Resumen del tratamiento
              </h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--color-muted)', lineHeight: 1.7 }}>
                {selectedService.resumen}
              </p>
            </div>
            
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--color-charcoal)', marginBottom: '12px', letterSpacing: '0.05em' }}>
                Procedimiento paso a paso
              </h3>
              <ol style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedService.procedimiento.map((step, idx) => (
                  <li key={idx} style={{ fontSize: '0.925rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            
            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--color-blush)', paddingTop: '24px' }}>
              <a
                href="https://www.fresha.com/es/lvp/estetica-loto-calle-30-de-mayo-san-pedro-7xN07q"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  background: 'var(--color-rose-dark)',
                  color: '#fff',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  textAlign: 'center',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-charcoal)'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-rose-dark)'}
              >
                Reservar Cita
              </a>
              <button
                onClick={() => setSelectedService(null)}
                style={{
                  background: 'var(--color-blush)',
                  border: 'none',
                  color: 'var(--color-charcoal)',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = '#e6ebe6'}
                onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-blush)'}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Note */}
      <section id="services-note" style={{ background: 'var(--color-blush)', padding: '48px 24px', textAlign: 'center' }} aria-label="Nota sobre reservas">
        <p style={{ maxWidth: '640px', margin: '0 auto', fontSize: '0.9rem', color: 'var(--color-muted)', lineHeight: 1.8 }}>
          * Reserva tu sesión cómodamente online a través de nuestra plataforma en Fresha. Para cualquier duda o consulta personalizada, ponte en contacto con nosotras por teléfono o WhatsApp.
        </p>
      </section>
    </main>
  )
}
