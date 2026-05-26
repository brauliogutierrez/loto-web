import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

type Category = 'todos' | 'barberia' | 'masajes' | 'depilacion'

interface Service {
  id: string
  category: Category
  name: string
  desc: string
  duration: string
  resumen: string
  procedimiento: string[]
  tag?: string
}

const services: Service[] = [
  // Barbería
  {
    id: 'svc-men-corte',
    category: 'barberia',
    name: 'Corte de Cabello Clásico / Moderno',
    desc: 'Corte de pelo personalizado adaptado a tus facciones, lavado con champú purificante y peinado con cera premium.',
    duration: '30 min',
    tag: 'Popular',
    resumen: 'Corte de cabello masculino diseñado a medida según tu fisonomía y tipo de cabello. Incluye lavado con masaje capilar relajante y peinado final con productos de fijación premium de acabado mate o brillo.',
    procedimiento: [
      'Asesoría de estilo y visajismo preliminar.',
      'Lavado con champú tratante y masaje estimulante del cuero cabelludo.',
      'Técnica de corte combinada (tijera y máquina) de alta precisión.',
      'Perfilado y limpieza de contornos del cuello a navaja con gel calmante.',
      'Peinado y aplicación de productos de acabado profesional.'
    ]
  },
  {
    id: 'svc-men-barba',
    category: 'barberia',
    name: 'Arreglo de Barba Tradicional',
    desc: 'Diseño y afeitado de barba con toalla caliente, aceites esenciales para ablandar el vello y bálsamo hidratante final.',
    duration: '25 min',
    tag: 'Clásico',
    resumen: 'Ritual completo para esculpir, perfilar y acondicionar la barba, utilizando técnicas tradicionales de toallas calientes para abrir los poros, navaja de afeitar y aceites hidratantes específicos.',
    procedimiento: [
      'Análisis de la dirección de crecimiento del vello y delimitación de líneas de contorno.',
      'Aplicación de toalla caliente aromatizada para abrir poros y ablandar la barba.',
      'Perfilado fino de mejillas y cuello con navaja clásica y gel translúcido.',
      'Recorte y rebajado de volumen para igualar la densidad y forma.',
      'Masaje final con aceites nutritivos y bálsamo hidratante protector.'
    ]
  },
  {
    id: 'svc-men-afeitado',
    category: 'barberia',
    name: 'Afeitado Completo Premium',
    desc: 'Afeitado completo de rostro con doble toalla caliente, espuma de brocha clásica y loción tonificante anti-irritación.',
    duration: '35 min',
    resumen: 'El afeitado más apurado y relajante a la antigua usanza, cuidando la piel del rostro mediante aceites protectores y doble toalla caliente para evitar cualquier irritación o enrojecimiento.',
    procedimiento: [
      'Aplicación de aceite pre-shave protector y suavizante.',
      'Primera toalla caliente humectante.',
      'Jabonado con brocha de tejón y crema de afeitar ultra-hidratante activa.',
      'Pasada experta de navaja a favor del pelo.',
      'Segunda toalla templada seguido de pasada a contrapelo si la piel lo permite.',
      'Toalla fría final para cerrar los poros.',
      'Aplicación de loción post-afeitado calmante y ligero masaje facial.'
    ]
  },
  {
    id: 'svc-men-ritual',
    category: 'barberia',
    name: 'Ritual Loto de Cuidado Facial y Barba',
    desc: 'Combinación de arreglo de barba tradicional con una exfoliación e hidratación facial express.',
    duration: '45 min',
    tag: 'Bestseller',
    resumen: 'La experiencia de barbería y cuidado de la piel definitiva para el hombre moderno. Une nuestro arreglo de barba tradicional a navaja con un tratamiento facial express revitalizante para un rostro descansado y luminoso.',
    procedimiento: [
      'Exfoliación facial suave para eliminar células muertas.',
      'Perfilado y arreglo de barba con ritual de toalla caliente.',
      'Afeitado de contornos a navaja.',
      'Aplicación de mascarilla de arcilla purificante express en zonas libres de barba.',
      'Retirada con toalla húmeda templada.',
      'Hidratación facial y nutrición de barba con aceites esenciales orgánicos.'
    ]
  },

  // Masajes
  {
    id: 'svc-men-descontrac',
    category: 'masajes',
    name: 'Masaje Descontracturante Espalda/Cervical',
    desc: 'Masaje de intensidad media-alta ideal para aliviar tensiones profundas acumuladas por el estrés o la postura.',
    duration: '45 min',
    tag: 'Recomendado',
    resumen: 'Tratamiento terapéutico enfocado en liberar tensiones, desarmar contracturas musculares y aliviar sobrecargas concentradas en la espalda, cuello, trapecios y zona lumbar.',
    procedimiento: [
      'Valoración muscular previa para identificar las zonas de mayor tensión.',
      'Calentamiento de los tejidos mediante pases superficiales.',
      'Amasamiento profundo, fricciones y presiones digitales en los puntos gatillo.',
      'Manipulaciones de descompresión en la zona cervical.',
      'Aplicación de crema o gel recuperador a base de árnica y mentol.'
    ]
  },
  {
    id: 'svc-men-deportivo',
    category: 'masajes',
    name: 'Masaje Deportivo de Piernas',
    desc: 'Masaje vigoroso diseñado para preparar la musculatura o acelerar la recuperación después del ejercicio.',
    duration: '50 min',
    resumen: 'Masaje manual profundo enfocado en el tren inferior para descargar la musculatura de las piernas, favorecer el retorno venoso, eliminar ácido láctico y prevenir lesiones post-entrenamiento.',
    procedimiento: [
      'Estudio rápido de la carga de entrenamiento y molestias.',
      'Aplicación de aceite de almendras dulces con aceites esenciales activadores.',
      'Amasamiento muscular profundo e intenso en gemelos, isquiotibiales y cuádriceps.',
      'Técnicas de percusión y vibración para destensar fibras musculares.',
      'Estiramientos pasivos asistidos al final de la sesión.'
    ]
  },
  {
    id: 'svc-men-craneo',
    category: 'masajes',
    name: 'Masaje Craneal y Facial Relajante',
    desc: 'Terapia suave en cabeza, cuello y rostro para desconectar la mente y aliviar la fatiga mental.',
    duration: '30 min',
    resumen: 'Tratamiento holístico extremadamente relajante que actúa sobre los principales puntos de tensión de la cabeza, cara y cuello, ideal para combatir el insomnio, el estrés laboral y el bruxismo.',
    procedimiento: [
      'Acomodación en camilla en un ambiente relajante con aromaterapia.',
      'Presiones suaves en puntos reflejos de la cara (sienes, frente y mandíbula).',
      'Masaje capilar rítmico y profundo en el cuero cabelludo.',
      'Maniobras descontracturantes suaves en el cuello y la base del cráneo.',
      'Aplicación de compresas templadas aromáticas de lavanda.'
    ]
  },
  {
    id: 'svc-men-relajante',
    category: 'masajes',
    name: 'Masaje Corporal Relajante Completo',
    desc: 'Masaje de cuerpo entero con aceites calientes que promueve el relax absoluto y la desconexión del día a día.',
    duration: '60 min',
    resumen: 'Un viaje de relajación profunda de la cabeza a los pies. Combina pases largos y fluidos con aceites botánicos calientes en un ambiente de luz tenue y música suave para restaurar la calma mental y física.',
    procedimiento: [
      'Acomodación en camilla templada con aromaterapia.',
      'Masaje suave y continuo en espalda, hombros y brazos.',
      'Masaje en extremidades inferiores (muslos y pantorrillas).',
      'Masaje podal para liberar la fatiga del calzado.',
      'Maniobras finales en cuello y cabeza para un descanso integral.'
    ]
  },

  // Depilación
  {
    id: 'svc-men-cera-cuerpo',
    category: 'depilacion',
    name: 'Depilación Corporal con Cera (Espalda o Pecho)',
    desc: 'Eliminación del vello de raíz con cera tibia de baja fusión, ideal para una piel suave por semanas.',
    duration: '30 min',
    resumen: 'Depilación profesional de zonas amplias (espalda completa o tórax y abdomen) utilizando ceras tibias de alta calidad y componentes calmantes que reducen la agresión y retardan el crecimiento del vello.',
    procedimiento: [
      'Desinfección de la piel y aplicación de loción preparatoria.',
      'Aplicación de cera tibia desechable de forma homogénea.',
      'Extracción rápida y precisa respetando la piel.',
      'Retirada de restos de cera con aceite post-depilatorio calmante.',
      'Aplicación de loción refrescante de Aloe Vera y masaje ligero.'
    ]
  },
  {
    id: 'svc-men-ipl-cuerpo',
    category: 'depilacion',
    name: 'Fotodepilación IPL Masculina (Espalda o Pecho)',
    desc: 'Tratamiento de eliminación del vello de forma progresiva y permanente con luz pulsada intensa.',
    duration: '40 min',
    tag: 'Tecnología',
    resumen: 'Sesión de depilación permanente de última tecnología adaptada al vello masculino. La energía del haz de luz ataca la raíz del vello debilitándola sesión tras sesión, evitando además la foliculitis y pelos enconados.',
    procedimiento: [
      'Valoración del tipo de piel e historial del paciente.',
      'Rasurado e higiene de la zona a tratar.',
      'Aplicación de gel conductor protector y refrigerante.',
      'Disparos sucesivos de luz pulsada calibrados al grosor del vello masculino.',
      'Limpieza y aplicación de crema regeneradora e hidratante con FPS.'
    ]
  },
  {
    id: 'svc-men-cejas-nariz',
    category: 'depilacion',
    name: 'Diseño de Cejas y Detalle Facial',
    desc: 'Perfilado natural de cejas masculinas junto con depilación de nariz y orejas.',
    duration: '20 min',
    resumen: 'Servicio express de limpieza e higiene facial enfocado en pulir el entrecejo, diseñar sutilmente las cejas masculinas (sin perder masculinidad) y eliminar el vello incómodo de la nariz y las orejas.',
    procedimiento: [
      'Estudio rápido de los rasgos faciales.',
      'Recorte de vello largo en cejas y perfilado con pinza y cera suave.',
      'Retirada rápida de vello de la zona nasal externa y conducto auditivo con cera elástica especial.',
      'Higiene del área tratada.',
      'Aplicación de gel calmante descongestivo.'
    ]
  }
]

const categories: { value: Category; label: string }[] = [
  { value: 'todos', label: 'Todos los servicios' },
  { value: 'barberia', label: 'Barbería & Pelo' },
  { value: 'masajes', label: 'Masajes & Bienestar' },
  { value: 'depilacion', label: 'Depilación' },
]

export default function ServicesMen() {
  const [active, setActive] = useState<Category>('todos')
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const filtered = active === 'todos' ? services : services.filter(s => s.category === active)

  return (
    <main id="main-content">
      {/* Hero */}
      <section id="services-men-hero" style={{
        position: 'relative',
        background: 'url("https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1920&q=85") center/cover no-repeat',
        padding: '200px 24px 140px',
        textAlign: 'center',
        overflow: 'hidden'
      }} aria-label="Encabezado de servicios masculinos">
        {/* Soft overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(25,36,25,0.85) 0%, rgba(244,247,244,0.98) 100%)', zIndex: 0 }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '16px' }}>Cuidado & Bienestar Masculino</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5vw, 3.4rem)', fontWeight: 300, color: 'var(--color-cream)', lineHeight: 1.15, marginBottom: '24px' }}>
            Servicios para Él<br /><em style={{ color: 'var(--color-gold-light)', fontStyle: 'italic' }}>Barbería, masajes y cuidado personal</em>
          </h1>
          <div className="divider-gold" aria-hidden="true" style={{ margin: '24px auto' }} />
          <p style={{ fontSize: '1.05rem', color: 'var(--color-cream)', opacity: 0.9, lineHeight: 1.8, fontWeight: 400 }}>
            Descubre nuestra carta exclusiva de tratamientos diseñados para el cuidado masculino. De la barbería clásica a terapias corporales de recuperación y depilación avanzada.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section id="services-men-filter" style={{ background: '#fff', padding: '0 24px', boxShadow: '0 2px 16px rgba(44,36,32,0.06)', position: 'sticky', top: '72px', zIndex: 50 }} aria-label="Filtro de categorías masculinas">
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '0', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {categories.map(({ value, label }) => (
            <button
              key={value}
              id={`filter-men-${value}`}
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
      <section id="services-men-grid" className="section-pad" aria-label={`Servicios de Hombres: ${categories.find(c => c.value === active)?.label}`} style={{ background: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {filtered.map((service) => {
              const { id, name, desc, duration, tag } = service
              return (
                <article key={id} id={id} className="hover-lift" style={{ background: '#fff', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 20px rgba(44,36,32,0.06)', border: '1px solid var(--color-blush)', position: 'relative', overflow: 'hidden' }}>
                  {tag && (
                    <span style={{ position: 'absolute', top: '16px', right: '16px', background: 'var(--color-rose-dark)', color: '#fff', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', padding: '3px 10px', borderRadius: '50px', textTransform: 'uppercase' }}>{tag}</span>
                  )}
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-charcoal)', marginBottom: '10px', paddingRight: tag ? '90px' : '0' }}>{name}</h3>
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
                        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-gold)'}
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
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-gold)'}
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
      <section id="services-men-note" style={{ background: 'var(--color-blush)', padding: '48px 24px', textAlign: 'center' }} aria-label="Nota sobre reservas masculinas">
        <p style={{ maxWidth: '640px', margin: '0 auto', fontSize: '0.9rem', color: 'var(--color-muted)', lineHeight: 1.8 }}>
          * Reserva tu sesión cómodamente online a través de nuestra plataforma en Fresha. Para cualquier duda o consulta personalizada, ponte en contacto con nosotras por teléfono o WhatsApp.
        </p>
      </section>
    </main>
  )
}
