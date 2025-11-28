import { Check } from "lucide-react"

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for trying out AutobotWA",
      features: [
        "Up to 100 messages/month",
        "Basic automated replies",
        "1 WhatsApp number",
        "Email support",
        "Basic analytics",
      ],
      highlighted: false,
    },
    {
      name: "Growth",
      price: "$29",
      description: "Most popular for growing businesses",
      features: [
        "Up to 5,000 messages/month",
        "Advanced automation flows",
        "Up to 3 WhatsApp numbers",
        "Priority support",
        "Advanced analytics & reports",
        "Broadcast campaigns",
        "Team collaboration",
      ],
      highlighted: true,
      badge: "Recommended",
    },
    {
      name: "Scale",
      price: "$79",
      description: "For larger teams and high volume",
      features: [
        "Unlimited messages",
        "Custom automation workflows",
        "Unlimited WhatsApp numbers",
        "24/7 priority support",
        "Custom integrations",
        "Dedicated account manager",
        "API access",
      ],
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Start with our free plan and upgrade as you grow. All paid plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-2xl scale-105"
                  : "bg-white border-2 border-gray-200"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 text-sm font-bold px-4 py-1 rounded-full shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.highlighted ? "text-emerald-50" : "text-gray-600"}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className={`text-5xl font-bold ${plan.highlighted ? "text-white" : "text-gray-900"}`}>
                    {plan.price}
                  </span>
                  {plan.price !== "Free" && (
                    <span className={`text-lg ${plan.highlighted ? "text-emerald-50" : "text-gray-600"}`}>/month</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-emerald-100" : "text-emerald-600"
                      }`}
                    />
                    <span className={`text-sm ${plan.highlighted ? "text-white" : "text-gray-700"}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-white text-emerald-600 hover:bg-emerald-50 shadow-lg"
                    : "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700"
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 mt-12">
          All plans include free updates and community support. Need a custom plan?{" "}
          <a href="#contact" className="text-emerald-600 hover:text-emerald-700 font-semibold underline">
            Contact us
          </a>
        </p>
      </div>
    </section>
  )
}
