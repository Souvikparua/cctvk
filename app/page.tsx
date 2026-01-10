"use client";
import { useState } from "react"; // Added useState
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Counter } from "@/components/ui/counter"
import { HeroCarousel } from "@/components/hero-carousel"
import Link from "next/link"
import Image from "next/image"
import {
  Code,
  Smartphone,
  Palette,
  Cloud,
  Cpu,
  Settings,
  Award,
  TrendingUp,
  Shield,
  Zap,
  Quote,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Users,
  Building,
  Briefcase,
  Monitor,
  Eye,
  Radio,
} from "lucide-react"

export default function HomePage() {
  // Add state for testimonial carousel
  const [currentIndex, setCurrentIndex] = useState(0);

  const services = [
    {
      icon: Code,
      title: "Web Development",
      description:
        "Challenge the market with next-generation web applications built with cutting-edge technologies on all major platforms.",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native iOS and Android apps that deliver seamless experiences across all devices and platforms.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Create exceptional user experiences with intuitive interfaces that drive engagement and conversion.",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description:
        "Take your company to new levels of security, accessibility and scalability with our cloud development services.",
    },
    {
      icon: Cpu,
      title: "AI & Automation",
      description:
        "Leverage the latest AI technologies to transform your business operations and deliver intelligent solutions.",
    },
    {
      icon: Settings,
      title: "Maintenance & Support",
      description:
        "Comprehensive 24/7 support ensuring your applications remain secure, updated, and performing optimally.",
    },
  ]

  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security with ISO 27001 certification protecting your valuable data and applications.",
    },
    {
      icon: Zap,
      title: "Rapid Innovation",
      description:
        "Cutting-edge technologies and agile methodologies delivering solutions 40% faster than industry average.",
    },
    {
      icon: TrendingUp,
      title: "Proven Scalability",
      description: "Architecture designed to scale from startup to enterprise, handling millions of users seamlessly.",
    },
    {
      icon: Award,
      title: "Unmatched Reliability",
      description: "99.99% uptime SLA with robust infrastructure and proactive monitoring across all deployments.",
    },
  ]

  const testimonials = [
    {
      title: "Transforming Business Through Technology", // Added title field
      quote:
        "Working with Cygnatrix has been transformative for our business. They delivered a complex enterprise solution on time and exceeded all expectations with their technical expertise.",
      author: "Sarah Johnson",
      role: "CEO",
      company: "TechStart Inc.",
      location: "New York, USA" // Added location
    },
    {
      title: "Cloud Migration Success", // Added title field
      quote:
        "The team at Cygnatrix demonstrated exceptional professionalism and technical prowess. Their cloud migration saved us 60% in infrastructure costs while improving performance.",
      author: "Michael Chen",
      role: "CTO",
      company: "InnovateCo",
      location: "San Francisco, USA" // Added location
    },
    {
      title: "World-Class Mobile Experience", // Added title field
      quote:
        "From initial consultation to final deployment, Cygnatrix provided world-class service. The mobile app they built has become our primary customer engagement channel.",
      author: "Emily Rodriguez",
      role: "Director of Technology",
      company: "GlobalTech Solutions",
      location: "London, UK" // Added location
    },
  ]

  const stats = [
    { value: "500+", label: "Projects Delivered" },
    { value: "250+", label: "Enterprise Clients" },
    { value: "98%", label: "Client Retention" },
    { value: "15+", label: "Years in Business" },
  ]

  const industries = [
    { icon: Building, label: "Finance & Banking" },
    { icon: Briefcase, label: "E-Commerce" },
    { icon: Users, label: "Healthcare" },
    { icon: Code, label: "Technology" },
  ]

  // Carousel navigation functions
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-32 overflow-hidden bg-[#1a2332]">
        {/* Background Carousel */}
        <HeroCarousel />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 z-[1]"></div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="flex justify-center mb-8 animate-fade-in">
              <div className="inline-flex items-center gap-2">
                <div className="w-3 h-3 bg-[#e63946] rounded-full animate-pulse"></div>
                <span className="text-sm font-bold text-white uppercase tracking-widest">FIVE-STAR SERVICE</span>
              </div>
            </div>

            {/* Heading with Corner Brackets */}
            <div className="relative inline-block mb-12">
              <div className="absolute -top-4 -left-4 w-16 h-16 border-l-4 border-t-4 border-white"></div>
              <div className="absolute -top-4 -right-4 w-16 h-16 border-r-4 border-t-4 border-white"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-l-4 border-b-4 border-white"></div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-r-4 border-b-4 border-white"></div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-wider text-white px-12 py-8">
                SAFETY IN EVERY FRAME
              </h1>
            </div>

            {/* CTA Button */}
            <div className="flex justify-center mb-20">
              <Button 
                asChild 
                size="lg"
                className="bg-transparent hover:bg-white/10 text-white border-2 border-white font-bold uppercase tracking-wide px-10 text-sm h-14"
              >
                <Link href="/contact">GET A FREE QUOTE</Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 max-w-5xl mx-auto">
              <div className="text-center group">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 border-4 border-[#e63946] rounded-lg flex items-center justify-center group-hover:bg-[#e63946] transition-colors">
                    <span className="text-3xl font-black text-[#e63946] group-hover:text-white transition-colors">4K</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2">ULTRA HIGH RESOLUTION</h3>
                <p className="text-gray-400">Trust us to deliver reliable solutions.</p>
              </div>
              
              <div className="text-center group">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 border-4 border-[#e63946] rounded-full flex items-center justify-center group-hover:bg-[#e63946] transition-colors">
                    <Eye className="w-10 h-10 text-[#e63946] group-hover:text-white transition-colors" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2">NIGHT VISION</h3>
                <p className="text-gray-400">Trust us to deliver reliable solutions.</p>
              </div>
              
              <div className="text-center group">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 border-4 border-[#e63946] rounded-full flex items-center justify-center group-hover:bg-[#e63946] transition-colors">
                    <Radio className="w-10 h-10 text-[#e63946] group-hover:text-white transition-colors" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-2">MOTION DETECTION</h3>
                <p className="text-gray-400">Trust us to deliver reliable solutions.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button 
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white hover:bg-white/10 transition-colors rounded-full"
          aria-label="Previous slide"
        >
          <ChevronLeft size={32} />
        </button>
        <button 
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white hover:bg-white/10 transition-colors rounded-full"
          aria-label="Next slide"
        >
          <ChevronRight size={32} />
        </button>

        {/* Slide Indicator */}
        <div className="absolute bottom-8 right-8 z-10 text-white text-xl font-bold">
          2 / 2
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">OUR SERVICES</p>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wide text-white mb-4">
                PROFESSIONAL CCTV<br />INSTALLATION AND SECURITY<br />SERVICES
              </h2>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Installation */}
              <div className="bg-[#1a2540] p-8 rounded-lg group hover:bg-[#243050] transition-colors relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#e63946]/10 to-transparent"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mb-6">
                    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                      <path d="M32 8L40 16L32 24L24 16L32 8Z" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="20" y="24" width="24" height="32" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="32" cy="40" r="4" stroke="#e63946" strokeWidth="3"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4">INSTALLATION</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Setting up cameras in strategic locations to ensure optimal coverage.
                  </p>
                </div>
              </div>

              {/* System Design */}
              <div className="bg-[#1a2540] p-8 rounded-lg group hover:bg-[#243050] transition-colors relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#e63946]/10 to-transparent"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mb-6">
                    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                      <rect x="12" y="28" width="16" height="16" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="36" y="12" width="16" height="16" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="36" y="36" width="16" height="16" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="28" y1="36" x2="36" y2="20" stroke="#e63946" strokeWidth="3"/>
                      <line x1="28" y1="36" x2="36" y2="44" stroke="#e63946" strokeWidth="3"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4">SYSTEM DESIGN</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Customized security system planning to meet specific requirements.
                  </p>
                </div>
              </div>

              {/* Maintenance */}
              <div className="bg-[#1a2540] p-8 rounded-lg group hover:bg-[#243050] transition-colors relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#e63946]/10 to-transparent"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mb-6">
                    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                      <circle cx="32" cy="32" r="20" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M32 16V32L40 40" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="32" cy="32" r="12" stroke="#e63946" strokeWidth="2"/>
                      <line x1="28" y1="28" x2="36" y2="36" stroke="#e63946" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4">MAINTENANCE</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Regular servicing and fixing of camera systems to ensure continuous functionality.
                  </p>
                </div>
              </div>

              {/* Monitoring */}
              <div className="bg-[#1a2540] p-8 rounded-lg group hover:bg-[#243050] transition-colors relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#e63946]/10 to-transparent"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mb-6">
                    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                      <rect x="8" y="12" width="48" height="32" rx="2" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="24" y="44" width="16" height="8" stroke="#e63946" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="16" y1="52" x2="48" y2="52" stroke="#e63946" strokeWidth="3" strokeLinecap="round"/>
                      <circle cx="32" cy="28" r="6" stroke="#e63946" strokeWidth="2"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4">MONITORING</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Real-time monitoring of security cameras by professionals or automated systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-24 overflow-hidden bg-[#1a2842]">
        {/* Background Image - Right Side */}
        <div className="absolute inset-y-0 right-0 w-1/2 z-0 hidden lg:block">
          <Image
            src="/w.jpg"
            alt="Security camera surveillance"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#1a2842]/20 to-[#1a2842]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Left Side - Content */}
              <div className="space-y-6">
                {/* Badge */}
                <div className="flex items-center gap-2 animate-fade-in">
                  <div className="w-3 h-3 bg-[#e63946] rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-300 uppercase tracking-widest font-semibold">WHY CHOOSE US</span>
                </div>

                {/* Main Heading */}
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-wide text-white leading-tight animate-fade-in">
                  UNMATCHED SURVEILLANCE,<br />UNRIVALED PROTECTION
                </h2>

                {/* Experience Box */}
                <div className="inline-block animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  <div className="bg-[#0d1929] border-l-4 border-[#0d1929] py-8 px-12 inline-block">
                    <div className="text-7xl md:text-8xl font-black text-white mb-1 leading-none">
                      15
                    </div>
                    <div className="text-base text-gray-400 font-normal tracking-wide">
                      Years of Experience
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-2">
                  {[
                    "Expertise You Can Trust",
                    "Top-Notch Technology",
                    "Custom Solutions for Every Budget",
                    "24/7 Support and Maintenance",
                    "Comprehensive Security Solutions",
                    "Proven Track Record"
                  ].map((feature, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3 group animate-slide-in-left"
                      style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                    >
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-[#e63946]" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-base text-white font-normal group-hover:text-gray-300 transition-colors">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="pt-4 animate-fade-in" style={{ animationDelay: '0.9s' }}>
                  <Button 
                    asChild 
                    size="lg"
                    className="bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wider px-8 text-xs h-12"
                  >
                    <Link href="/contact">GET A FREE QUOTE</Link>
                  </Button>
                </div>
              </div>

              {/* Right Side - Image Space (for mobile) */}
              <div className="lg:hidden">
                <Image
                  src="/w.jpg"
                  alt="Security camera surveillance"
                  width={600}
                  height={400}
                  className="rounded-lg w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Officially Certified Section */}
      <section className="py-24 bg-[#0a1628]">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in">
                <div className="w-3 h-3 bg-[#e63946] rounded-full animate-pulse"></div>
                <span className="text-sm text-white uppercase tracking-widest font-bold">OUR ACCREDITATIONS</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-white animate-fade-in">
                OFFICIALLY CERTIFIED
              </h2>
            </div>

            {/* Certification Badges */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
              {/* ISO 14001 Badge */}
              <div className="group animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="relative w-32 h-32 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <circle cx="60" cy="60" r="55" fill="none" stroke="#e63946" strokeWidth="3" strokeDasharray="5,5"/>
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#e63946" strokeWidth="2"/>
                    <text x="60" y="50" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">CERTIFIED</text>
                    <text x="60" y="68" textAnchor="middle" fill="white" fontSize="20" fontWeight="900">ISO</text>
                    <text x="60" y="82" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">14001</text>
                    <text x="60" y="95" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">CERTIFIED</text>
                  </svg>
                </div>
              </div>

              {/* ISO 9001 Circular Badge */}
              <div className="group animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="relative w-32 h-32 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <circle cx="60" cy="60" r="55" fill="#e63946"/>
                    <circle cx="60" cy="60" r="48" fill="#0a1628"/>
                    <circle cx="60" cy="60" r="45" fill="none" stroke="#e63946" strokeWidth="2"/>
                    <text x="60" y="35" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">INTERNATIONAL QUALITY</text>
                    <text x="60" y="58" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">ISO 9001</text>
                    <text x="60" y="75" textAnchor="middle" fill="#e63946" fontSize="24" fontWeight="bold">✓</text>
                    <text x="60" y="90" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">CERTIFIED</text>
                  </svg>
                </div>
              </div>

              {/* ISO 9001 Stars Badge */}
              <div className="group animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="relative w-32 h-32 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <circle cx="60" cy="60" r="55" fill="none" stroke="#e63946" strokeWidth="2"/>
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#e63946" strokeWidth="1" strokeDasharray="2,2"/>
                    <circle cx="60" cy="60" r="45" fill="#0a1628"/>
                    <text x="60" y="50" textAnchor="middle" fill="white" fontSize="22" fontWeight="900">ISO</text>
                    <text x="60" y="68" textAnchor="middle" fill="white" fontSize="22" fontWeight="900">9001</text>
                    <text x="60" y="80" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">CERTIFIED</text>
                    <text x="60" y="92" textAnchor="middle" fill="#e63946" fontSize="12">★★★★</text>
                  </svg>
                </div>
              </div>

              {/* ISO 14001 Quality Badge */}
              <div className="group animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="relative w-32 h-32 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <circle cx="60" cy="60" r="55" fill="#e63946"/>
                    <circle cx="60" cy="60" r="48" fill="#0a1628"/>
                    <path d="M 60 25 L 70 45 L 90 45 L 75 58 L 82 78 L 60 65 L 38 78 L 45 58 L 30 45 L 50 45 Z" fill="none" stroke="#e63946" strokeWidth="2"/>
                    <text x="60" y="35" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">CERTIFIED QUALITY</text>
                    <text x="60" y="68" textAnchor="middle" fill="white" fontSize="16" fontWeight="900">ISO 14001</text>
                    <text x="60" y="90" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">CERTIFIED QUALITY</text>
                  </svg>
                </div>
              </div>

              {/* ISO 9001 Quality Assured Badge */}
              <div className="group animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <div className="relative w-32 h-32 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <circle cx="60" cy="60" r="55" fill="none" stroke="#e63946" strokeWidth="3"/>
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#e63946" strokeWidth="1" strokeDasharray="3,3"/>
                    <circle cx="60" cy="60" r="42" fill="#0a1628"/>
                    <text x="60" y="35" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">QUALITY ASSURED</text>
                    <text x="60" y="50" textAnchor="middle" fill="#e63946" fontSize="12">★★★★★</text>
                    <text x="60" y="68" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">ISO9001</text>
                    <text x="60" y="85" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">CERTIFIED</text>
                  </svg>
                </div>
              </div>

              {/* ISO 22000 Badge */}
              <div className="group animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="relative w-32 h-32 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    <circle cx="60" cy="60" r="55" fill="#e63946"/>
                    <circle cx="60" cy="60" r="50" fill="#0a1628"/>
                    <path d="M 40 50 Q 60 30 80 50" fill="none" stroke="#e63946" strokeWidth="2"/>
                    <path d="M 40 70 Q 60 90 80 70" fill="none" stroke="#e63946" strokeWidth="2"/>
                    <text x="60" y="35" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">QUALITY ASSURANCE</text>
                    <text x="60" y="65" textAnchor="middle" fill="white" fontSize="18" fontWeight="900">ISO22000</text>
                    <text x="60" y="78" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">CERTIFIED</text>
                    <text x="60" y="90" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">ISO GUARANTEE</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Choice Section */}
      <section className="py-24 bg-[#1e2d3f]">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in">
                <div className="w-3 h-3 bg-[#e63946] rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-400 uppercase tracking-widest font-bold">MOST COMPLETE</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-white animate-fade-in">
                BRAND CHOICE
              </h2>
            </div>

            {/* Brand Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {/* Brand 1 - SWANN */}
              <div className="group animate-fade-in-up relative overflow-hidden rounded-lg" style={{ animationDelay: '0.1s' }}>
                <div className="bg-[#2a3d52] rounded-lg p-8 flex flex-col items-center justify-center aspect-video transition-all duration-300">
                  <Image
                    src="/prod1.jpg"
                    alt="SWANN Security System"
                    width={300}
                    height={200}
                    className="w-full h-auto object-contain mb-6"
                  />
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">SWANN</h3>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a1628] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-8 rounded-lg">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">SWANN</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Non ullamco magna qui non dolore sit ut prudent quis sit et ni si sed occaecat dolore consectetur tempor nostrud sit laboris in nostrud sed.
                    </p>
                  </div>
                  <Button 
                    asChild 
                    className="bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wider text-xs h-10 w-fit"
                  >
                    <Link href="/portfolio">VIEW DETAILS</Link>
                  </Button>
                </div>
              </div>

              {/* Brand 2 - HONEYWELL */}
              <div className="group animate-fade-in-up relative overflow-hidden rounded-lg" style={{ animationDelay: '0.2s' }}>
                <div className="bg-[#2a3d52] rounded-lg p-8 flex flex-col items-center justify-center aspect-video transition-all duration-300">
                  <Image
                    src="/prod2.jpg"
                    alt="HONEYWELL Security System"
                    width={300}
                    height={200}
                    className="w-full h-auto object-contain mb-6"
                  />
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">HONEYWELL</h3>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a1628] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-8 rounded-lg">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">HONEYWELL</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Non ullamco magna qui non dolore sit ut prudent quis sit et ni si sed occaecat dolore consectetur tempor nostrud sit laboris in nostrud sed.
                    </p>
                  </div>
                  <Button 
                    asChild 
                    className="bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wider text-xs h-10 w-fit"
                  >
                    <Link href="/portfolio">VIEW DETAILS</Link>
                  </Button>
                </div>
              </div>

              {/* Brand 3 - HIKVISION */}
              <div className="group animate-fade-in-up relative overflow-hidden rounded-lg" style={{ animationDelay: '0.3s' }}>
                <div className="bg-[#2a3d52] rounded-lg p-8 flex flex-col items-center justify-center aspect-video transition-all duration-300">
                  <Image
                    src="/prod3.jpg"
                    alt="HIKVISION Security System"
                    width={300}
                    height={200}
                    className="w-full h-auto object-contain mb-6"
                  />
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">HIKVISION</h3>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a1628] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-8 rounded-lg">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">HIKVISION</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Non ullamco magna qui non dolore sit ut prudent quis sit et ni si sed occaecat dolore consectetur tempor nostrud sit laboris in nostrud sed.
                    </p>
                  </div>
                  <Button 
                    asChild 
                    className="bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wider text-xs h-10 w-fit"
                  >
                    <Link href="/portfolio">VIEW DETAILS</Link>
                  </Button>
                </div>
              </div>

              {/* Brand 4 - BOSCH */}
              <div className="group animate-fade-in-up relative overflow-hidden rounded-lg" style={{ animationDelay: '0.4s' }}>
                <div className="bg-[#2a3d52] rounded-lg p-8 flex flex-col items-center justify-center aspect-video transition-all duration-300">
                  <Image
                    src="/prod4.jpg"
                    alt="BOSCH Security System"
                    width={300}
                    height={200}
                    className="w-full h-auto object-contain mb-6"
                  />
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">BOSCH</h3>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a1628] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-8 rounded-lg">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">BOSCH</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Non ullamco magna qui non dolore sit ut prudent quis sit et ni si sed occaecat dolore consectetur tempor nostrud sit laboris in nostrud sed.
                    </p>
                  </div>
                  <Button 
                    asChild 
                    className="bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wider text-xs h-10 w-fit"
                  >
                    <Link href="/portfolio">VIEW DETAILS</Link>
                  </Button>
                </div>
              </div>

              {/* Brand 5 - DAHUA */}
              <div className="group animate-fade-in-up relative overflow-hidden rounded-lg" style={{ animationDelay: '0.5s' }}>
                <div className="bg-[#2a3d52] rounded-lg p-8 flex flex-col items-center justify-center aspect-video transition-all duration-300">
                  <Image
                    src="/prod5.jpg"
                    alt="DAHUA Security System"
                    width={300}
                    height={200}
                    className="w-full h-auto object-contain mb-6"
                  />
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">DAHUA</h3>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a1628] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-8 rounded-lg">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">DAHUA</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Non ullamco magna qui non dolore sit ut prudent quis sit et ni si sed occaecat dolore consectetur tempor nostrud sit laboris in nostrud sed.
                    </p>
                  </div>
                  <Button 
                    asChild 
                    className="bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wider text-xs h-10 w-fit"
                  >
                    <Link href="/portfolio">VIEW DETAILS</Link>
                  </Button>
                </div>
              </div>

              {/* Brand 6 - LOREX */}
              <div className="group animate-fade-in-up relative overflow-hidden rounded-lg" style={{ animationDelay: '0.6s' }}>
                <div className="bg-[#2a3d52] rounded-lg p-8 flex flex-col items-center justify-center aspect-video transition-all duration-300">
                  <Image
                    src="/prod6.jpg"
                    alt="LOREX Security System"
                    width={300}
                    height={200}
                    className="w-full h-auto object-contain mb-6"
                  />
                  <h3 className="text-xl font-black text-white uppercase tracking-wider">LOREX</h3>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0a1628] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-8 rounded-lg">
                  <div>
                    <h3 className="text-xl font-black text-white uppercase tracking-wider mb-4">LOREX</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      Non ullamco magna qui non dolore sit ut prudent quis sit et ni si sed occaecat dolore consectetur tempor nostrud sit laboris in nostrud sed.
                    </p>
                  </div>
                  <Button 
                    asChild 
                    className="bg-[#e63946] hover:bg-[#d62839] text-white border-none font-bold uppercase tracking-wider text-xs h-10 w-fit"
                  >
                    <Link href="/portfolio">VIEW DETAILS</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}