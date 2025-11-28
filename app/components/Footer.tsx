import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="border-t border-gray-800 bg-gradient-to-b from-gray-950 to-black">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Left - Branding */}
          <div>
            <h3 className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-xl font-bold text-transparent">
              AutobotWA
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Simplifying WhatsApp automation for businesses worldwide. Automate conversations, boost engagement, and
              save time.
            </p>
          </div>

          {/* Middle - Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white">Quick Links</h4>
            <nav className="mt-4 flex flex-col gap-3">
              <Link href="#home" className="text-sm text-gray-400 transition-colors hover:text-emerald-400">
                Home
              </Link>
              <Link href="#features" className="text-sm text-gray-400 transition-colors hover:text-emerald-400">
                Features
              </Link>
              <Link href="#testimonials" className="text-sm text-gray-400 transition-colors hover:text-emerald-400">
                Testimonials
              </Link>
              <Link href="#pricing" className="text-sm text-gray-400 transition-colors hover:text-emerald-400">
                Pricing
              </Link>
            </nav>
          </div>

          {/* Right - Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white">Contact Us</h4>
            <p className="mt-4 text-sm text-gray-400">Have questions? Email us</p>
            <a
              href="mailto:hello@autobotwa.app"
              className="mt-2 inline-block text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
            >
              hello@autobotwa.app
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-500">&copy; {currentYear} AutobotWA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
