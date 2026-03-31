import { useEffect, useRef, useState } from 'react'

const products = [
  {
    name: 'Lejes para cubiertas',
    desc: 'Elementos prefabricados de concreto para cubiertas livianas, ideales para vivienda y construcciones rurales.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M4 21V10l8-6 8 6v11M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    name: 'Lejes para entrepisos',
    desc: 'Resistencia y durabilidad garantizada para entrepisos de viviendas de 2 o más niveles. Fabricación a medida.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M3 14h18M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z" />
      </svg>
    ),
  },
  {
    name: 'Lejes para canales',
    desc: 'Soluciones de drenaje y canalización para vías, urbanizaciones y proyectos de infraestructura.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v18m-7-4c0-3.5 3.5-5 7-7 3.5 2 7 3.5 7 7" />
      </svg>
    ),
  },
  {
    name: 'Postes y columnas',
    desc: 'Elementos estructurales prefabricados para cerramientos, cercas y soporte de construcciones.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v18M15 3v18M3 21h18M3 3h18" />
      </svg>
    ),
  },
]

const advantages = [
  { value: 'Fabricación propia', icon: '🏭' },
  { value: 'Entrega inmediata', icon: '🚛' },
  { value: 'Precios de fábrica', icon: '💰' },
  { value: 'Asesoría técnica', icon: '📐' },
]

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return inView
}

export default function Factory() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef)

  return (
    <section id="fabrica" ref={sectionRef} className="py-24 bg-brand-blue relative overflow-hidden">
      {/* Patrón de fondo */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-brand-orange" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Fabricación propia
          </p>
          <h2 className="text-4xl md:text-5xl text-white font-black mb-5">
            Fábrica de
            <span className="text-brand-orange"> Lejes</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Producimos lejes de concreto de alta resistencia en nuestra propia planta en La Unión, Antioquia.
            Calidad garantizada, precios directos de fábrica y entrega oportuna para tu obra.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product, i) => (
            <div
              key={product.name}
              className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-brand-orange/50 transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: inView ? `${200 + i * 100}ms` : '0ms' }}
            >
              <div className="w-14 h-14 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange mb-4 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                {product.icon}
              </div>
              <h3 className="text-white font-bold text-base mb-2">{product.name}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{product.desc}</p>
            </div>
          ))}
        </div>

        {/* Process + Advantages */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left — Process */}
          <div className={`transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <h3 className="text-white font-black text-2xl mb-6">Nuestro proceso</h3>
            <div className="space-y-5">
              {[
                { step: '01', title: 'Mezcla de concreto', desc: 'Dosificación precisa de cemento, arena y agregados para máxima resistencia.' },
                { step: '02', title: 'Moldeado y vibrado', desc: 'Vaciado en moldes industriales con vibración mecánica para eliminar burbujas de aire.' },
                { step: '03', title: 'Curado controlado', desc: 'Proceso de curado con humedad constante durante mínimo 7 días.' },
                { step: '04', title: 'Control de calidad', desc: 'Inspección rigurosa antes de la entrega. Cada pieza cumple normas de resistencia.' },
              ].map((item, i) => (
                <div key={item.step} className="flex gap-4 items-start group/item">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-orange/20 text-brand-orange font-black text-sm flex items-center justify-center group-hover/item:bg-brand-orange group-hover/item:text-white transition-colors">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-0.5">{item.title}</h4>
                    <p className="text-white/45 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Advantages + CTA */}
          <div className={`transition-all duration-700 delay-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h3 className="text-white font-black text-2xl mb-6">¿Por qué elegirnos?</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {advantages.map((adv) => (
                  <div key={adv.value} className="bg-white/5 rounded-lg p-4 text-center hover:bg-white/10 transition-colors">
                    <div className="text-2xl mb-2">{adv.icon}</div>
                    <p className="text-white font-semibold text-sm">{adv.value}</p>
                  </div>
                ))}
              </div>
              <a
                href="#contacto"
                className="block w-full text-center bg-brand-orange text-white font-bold px-8 py-4 rounded-lg hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
              >
                Cotizar lejes para mi obra
              </a>
              <p className="text-white/30 text-xs text-center mt-3">
                Envíanos las medidas y cantidad — te respondemos en menos de 24 horas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
