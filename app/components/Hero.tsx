import Link from "next/link"
import { MessageCircle, Zap } from "lucide-react"

export default function Hero() {
  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xl">
              <MessageCircle className="h-6 w-6 text-emerald-500" />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
                AutobotWA
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Features
              </a>
              <a href="#testimonials" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Testimonials
              </a>
              <a href="#pricing" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
      >
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

        {/* Gradient Orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />

        <main className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
            {/* Left Side - Content */}
            <div className="flex-1 text-center md:text-left space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <Zap className="h-4 w-4 text-emerald-400" />
                <span className="text-sm font-medium text-emerald-300">WhatsApp Automation for Businesses</span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                <span className="text-white">Automate Customer Chats on</span>{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
                  WhatsApp
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed text-pretty max-w-2xl">
                AutobotWA helps businesses send automated replies, broadcasts, and reminders on WhatsApp without coding.
                Save time and engage customers 24/7.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <Link
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 transition-all"
                >
                  Get Started Free
                </Link>
                <Link
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-gray-700 text-white font-semibold hover:bg-gray-800 hover:border-gray-600 transition-all"
                >
                  Book a Demo
                </Link>
              </div>
            </div>

            {/* Right Side - Dashboard Mockup */}
            <div className="flex-1 w-full max-w-xl">
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 rounded-2xl blur-2xl" />

                {/* Dashboard Card */}
                <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 shadow-2xl overflow-hidden">
                  {/* Header */}
                  <div className="bg-gray-800/50 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                        <MessageCircle className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">WhatsApp Automation</h3>
                        <p className="text-xs text-gray-400">Active Campaign</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs text-emerald-400 font-medium">Live</span>
                    </div>
                  </div>

                  {/* Chat Messages */}
                  <div className="p-6 space-y-4">
                    {/* Incoming Message */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="bg-gray-800 rounded-lg rounded-tl-none px-4 py-3">
                          <p className="text-sm text-gray-300">Hi, what are your business hours?</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1 block">2:34 PM</span>
                      </div>
                    </div>

                    {/* Automated Reply */}
                    <div className="flex items-start gap-3 flex-row-reverse">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex-shrink-0 flex items-center justify-center">
                        <Zap className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-lg rounded-tr-none px-4 py-3">
                          <p className="text-sm text-white">
                            {"We're open Monday-Friday, 9 AM - 6 PM. How can I help you today? 🤖"}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 mt-1 justify-end">
                          <span className="text-xs text-emerald-400 font-medium">Auto-reply</span>
                          <span className="text-xs text-gray-500">2:34 PM</span>
                        </div>
                      </div>
                    </div>

                    {/* Incoming Message */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="bg-gray-800 rounded-lg rounded-tl-none px-4 py-3">
                          <p className="text-sm text-gray-300">I need product information</p>
                        </div>
                        <span className="text-xs text-gray-500 mt-1 block">2:35 PM</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats Footer */}
                  <div className="bg-gray-800/30 border-t border-gray-700 px-6 py-4 grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Messages</p>
                      <p className="text-lg font-bold text-white">2.4K</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Response Rate</p>
                      <p className="text-lg font-bold text-emerald-400">98%</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-400">Avg. Time</p>
                      <p className="text-lg font-bold text-white">{"<1s"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  )
}
