import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50 text-gray-800 overflow-hidden rounded-t-[50px] md:rounded-t-[80px]">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 animate-fade-in">
          {/* Company Info */}
          <div className="group">
            <div className="flex items-center mb-6">
              <Link href="/" className="group">
                <Image 
                  src="/logo.png" 
                  alt="Cygnatrix IT Logo" 
                  width={200} 
                  height={60} 
                  className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Building smart digital solutions for the future. Empowering businesses through innovation, expertise, and
              dedication.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com/share/p/1RxTeDsBVT/"
                className="w-10 h-10 rounded-lg bg-white hover:bg-blue-600 hover:text-white shadow-sm flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-md"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://x.com/cygnatrix/status/1998660185393602962?s=20"
                className="w-10 h-10 rounded-lg bg-white hover:bg-sky-500 hover:text-white shadow-sm flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-md"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.linkedin.com/posts/cygnatrix-it-solutions-0a5b02385_seoservices-digitalmarketing-businessgrowth-activity-7404426964234862594-pIbx?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAF8Gof0B-_Q78fULBS9mk2fFpo2bOsXo6Qc"
                className="w-10 h-10 rounded-lg bg-white hover:bg-blue-700 hover:text-white shadow-sm flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-md"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/cygnatrix"
                className="w-10 h-10 rounded-lg bg-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white shadow-sm flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-md"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="group">
            <h3 className="font-bold text-lg mb-6 text-gray-900 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full group-hover:w-full transition-all duration-300"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-blue-600 transition-all inline-flex items-center group/link hover:translate-x-2 duration-300"
                >
                  <ArrowRight
                    size={16}
                    className="mr-2 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all text-blue-500"
                  />
                  <span className="relative">
                    Home
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover/link:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-blue-600 transition-all inline-flex items-center group/link hover:translate-x-2 duration-300"
                >
                  <ArrowRight
                    size={16}
                    className="mr-2 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all text-blue-500"
                  />
                  <span className="relative">
                    About Us
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover/link:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-blue-600 transition-all inline-flex items-center group/link hover:translate-x-2 duration-300"
                >
                  <ArrowRight
                    size={16}
                    className="mr-2 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all text-blue-500"
                  />
                  <span className="relative">
                    Services
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover/link:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="text-gray-600 hover:text-blue-600 transition-all inline-flex items-center group/link hover:translate-x-2 duration-300"
                >
                  <ArrowRight
                    size={16}
                    className="mr-2 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all text-blue-500"
                  />
                  <span className="relative">
                    Portfolio
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover/link:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-blue-600 transition-all inline-flex items-center group/link hover:translate-x-2 duration-300"
                >
                  <ArrowRight
                    size={16}
                    className="mr-2 opacity-0 -ml-6 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all text-blue-500"
                  />
                  <span className="relative">
                    Contact
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover/link:w-full transition-all duration-300"></span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="group">
            <h3 className="font-bold text-lg mb-6 text-gray-900 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full group-hover:w-full transition-all duration-300"></span>
            </h3>
            <ul className="space-y-3">
              <li className="text-gray-600 hover:text-blue-600 transition-all cursor-pointer hover:translate-x-2 duration-300 flex items-center group/item">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 group-hover/item:scale-150 transition-transform"></span>
                Web Development
              </li>
              <li className="text-gray-600 hover:text-blue-600 transition-all cursor-pointer hover:translate-x-2 duration-300 flex items-center group/item">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 group-hover/item:scale-150 transition-transform"></span>
                Mobile App Development
              </li>
              <li className="text-gray-600 hover:text-blue-600 transition-all cursor-pointer hover:translate-x-2 duration-300 flex items-center group/item">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 group-hover/item:scale-150 transition-transform"></span>
                UI/UX Design
              </li>
              <li className="text-gray-600 hover:text-blue-600 transition-all cursor-pointer hover:translate-x-2 duration-300 flex items-center group/item">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 group-hover/item:scale-150 transition-transform"></span>
                Cloud Solutions
              </li>
              <li className="text-gray-600 hover:text-blue-600 transition-all cursor-pointer hover:translate-x-2 duration-300 flex items-center group/item">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 group-hover/item:scale-150 transition-transform"></span>
                AI & Automation
              </li>
              <li className="text-gray-600 hover:text-blue-600 transition-all cursor-pointer hover:translate-x-2 duration-300 flex items-center group/item">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2 group-hover/item:scale-150 transition-transform"></span>
                Maintenance & Support
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="group">
            <h3 className="font-bold text-lg mb-6 text-gray-900 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full group-hover:w-full transition-all duration-300"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group/contact hover:translate-x-2 transition-transform duration-300">
                <MapPin
                  size={20}
                  className="text-blue-600 mt-1 flex-shrink-0 group-hover/contact:scale-110 transition-all duration-300"
                />
                <span className="text-gray-600 group-hover/contact:text-gray-900 transition-colors">
                  57E Tech Street, Kolkata Sector-5, India
                </span>
              </li>
              <li className="flex items-center space-x-3 group/contact hover:translate-x-2 transition-transform duration-300">
                <Phone size={20} className="text-blue-600 flex-shrink-0 group-hover/contact:scale-110 transition-all duration-300" />
                <a href="tel:+918927891273" className="text-gray-600 hover:text-gray-900 transition-colors">
                  +91 (892) 789-1273
                </a>
              </li>
              <li className="flex items-center space-x-3 group/contact hover:translate-x-2 transition-transform duration-300">
                <Mail size={20} className="text-blue-600 flex-shrink-0 group-hover/contact:scale-110 transition-all duration-300" />
                <a
                  href="mailto:support@cygnatrix.com"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  support@cygnatrix.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">© 2025 Cygnatrix IT Solutions. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="text-gray-600 hover:text-blue-600 text-sm transition-colors relative group/footer">
              Privacy Policy
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover/footer:w-full transition-all duration-300"></span>
            </Link>
            <Link href="/terms" className="text-gray-600 hover:text-blue-600 text-sm transition-colors relative group/footer">
              Terms of Service
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover/footer:w-full transition-all duration-300"></span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}