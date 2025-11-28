import { MessageSquare, Megaphone, BarChart3, Clock, Users, Workflow } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: MessageSquare,
      title: "Smart Auto-Replies",
      description:
        "Respond instantly with predefined flows. Set up intelligent conversation paths that guide customers automatically.",
    },
    {
      icon: Megaphone,
      title: "Broadcast Campaigns",
      description:
        "Send updates and offers to segments. Reach thousands of customers with personalized messages in seconds.",
    },
    {
      icon: BarChart3,
      title: "Conversation Analytics",
      description:
        "View message stats and response times. Track engagement, conversion rates, and customer satisfaction metrics.",
    },
    {
      icon: Clock,
      title: "Smart Scheduling",
      description:
        "Schedule messages and reminders for optimal delivery times. Never miss a follow-up or important update.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Multiple agents, unified inbox. Manage conversations across your team with role-based access control.",
    },
    {
      icon: Workflow,
      title: "Workflow Automation",
      description:
        "Build complex automation flows without code. Trigger actions based on customer responses and behaviors.",
    },
  ]

  return (
    <section id="features" className="relative w-full py-20 bg-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
            Powerful Features for Modern Teams
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed text-pretty">
            AutobotWA helps automate replies, schedule broadcasts, and track performance. Everything you need to scale
            customer engagement on WhatsApp.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
