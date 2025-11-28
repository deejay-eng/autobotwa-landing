import { Quote } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "AutobotWA helped us reduce response time by 80%. Our customers love the instant replies, and our team can focus on complex queries.",
      name: "Sarah Mitchell",
      role: "Founder",
      company: "CafeCloud",
      initials: "SM",
    },
    {
      quote:
        "We send 10,000+ WhatsApp messages monthly without lifting a finger. The automation is seamless and the broadcast feature is a game-changer.",
      name: "Raj Patel",
      role: "Marketing Head",
      company: "StyleHub",
      initials: "RP",
    },
    {
      quote:
        "Setting up was incredibly easy. No coding required, and we were live in under 30 minutes. Highly recommend for any growing business.",
      name: "Emily Chen",
      role: "Operations Manager",
      company: "FreshMart",
      initials: "EC",
    },
  ]

  return (
    <section id="testimonials" className="relative py-24 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Loved by Growing Businesses</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Founders and marketing teams trust AutobotWA to manage WhatsApp communication at scale, saving hours every
            week.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:shadow-2xl hover:shadow-emerald-500/20 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-emerald-500 opacity-50" />
              </div>

              {/* Quote Text */}
              <p className="text-slate-300 text-base leading-relaxed mb-6">"{testimonial.quote}"</p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                {/* Avatar with Initials */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">{testimonial.initials}</span>
                </div>

                {/* Name and Role */}
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-slate-400 text-sm">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
