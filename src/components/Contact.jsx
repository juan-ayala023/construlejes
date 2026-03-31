import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contacto" className="py-24 bg-brand-blue-pale">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-brand-orange text-xs font-bold tracking-[0.3em] uppercase mb-4">
            Contáctanos
          </p>
          <h2 className="text-4xl md:text-5xl text-brand-blue font-black leading-tight mb-4">
            Hagamos realidad
            <br />tu proyecto
          </h2>
          <p className="text-brand-gray max-w-xl mx-auto leading-relaxed">
            Cuéntanos qué necesitas y te respondemos a la brevedad con un presupuesto
            sin costo ni compromiso.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — info + mapa */}
          <div className="space-y-8">
            {/* Info de contacto */}
            <div className="bg-brand-blue rounded-xl p-8 text-white space-y-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  label: 'Teléfono / WhatsApp',
                  value: '+57 320 781 3275',
                  href: 'https://wa.me/573207813275',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: 'Correo electrónico',
                  value: 'construlejes@gmail.com',
                  href: 'mailto:construlejes6@gmail.com',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: 'Ubicación',
                  value: 'La Unión, Antioquia, Colombia',
                  href: 'https://www.google.com/maps/search/La+Uni%C3%B3n+Antioquia+Colombia',
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 hover:opacity-80 transition-opacity"
                >
                  <div className="text-brand-orange mt-0.5 shrink-0">{item.icon}</div>
                  <div>
                    <div className="text-white/50 text-xs mb-0.5">{item.label}</div>
                    <div className="text-white font-semibold">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Mapa embebido */}
            <div className="rounded-xl overflow-hidden border-2 border-brand-blue-pale shadow-sm">
              <iframe
                title="Ubicación Construlejes — La Unión, Antioquia"
                src="https://maps.google.com/maps?q=La+Uni%C3%B3n%2C+Antioquia%2C+Colombia&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://www.google.com/maps/search/La+Uni%C3%B3n+Antioquia+Colombia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-brand-blue text-white text-xs font-bold py-2.5 hover:opacity-90 transition-opacity"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Ver en Google Maps
              </a>
            </div>
          </div>

          {/* Right — formulario */}
          <div className="bg-white rounded-xl border-2 border-brand-blue-pale p-8 shadow-sm">
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-black text-brand-blue text-xl mb-2">¡Mensaje enviado!</h3>
                <p className="text-brand-gray">
                  Gracias por contactarnos. Te responderemos pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-blue mb-1.5">Nombre *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full border-2 border-brand-blue-pale rounded px-3.5 py-2.5 text-sm text-brand-blue placeholder-brand-gray/50 focus:outline-none focus:border-brand-orange transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-blue mb-1.5">Teléfono *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+57 320..."
                      className="w-full border-2 border-brand-blue-pale rounded px-3.5 py-2.5 text-sm text-brand-blue placeholder-brand-gray/50 focus:outline-none focus:border-brand-orange transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-blue mb-1.5">Correo electrónico</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@correo.com"
                    className="w-full border-2 border-brand-blue-pale rounded px-3.5 py-2.5 text-sm text-brand-blue placeholder-brand-gray/50 focus:outline-none focus:border-brand-orange transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-blue mb-1.5">Servicio de interés</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full border-2 border-brand-blue-pale rounded px-3.5 py-2.5 text-sm text-brand-blue focus:outline-none focus:border-brand-orange transition-colors bg-white"
                  >
                    <option value="">Seleccionar...</option>
                    <option>Construcción desde cero</option>
                    <option>Remodelación o ampliación</option>
                    <option>Diseño y planos</option>
                    <option>Compra de casa</option>
                    <option>Acabados y pintura</option>
                    <option>Asesoría técnica</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-blue mb-1.5">Mensaje</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Cuéntanos sobre tu proyecto..."
                    className="w-full border-2 border-brand-blue-pale rounded px-3.5 py-2.5 text-sm text-brand-blue placeholder-brand-gray/50 focus:outline-none focus:border-brand-orange transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-orange text-white font-black py-3.5 rounded hover:opacity-90 transition-opacity text-sm"
                >
                  Solicitar cotización gratuita
                </button>
                <p className="text-center text-brand-gray text-xs">
                  Respondemos en menos de 24 horas · Sin compromiso
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
