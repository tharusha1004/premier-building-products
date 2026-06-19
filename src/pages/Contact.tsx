import React, { useEffect } from 'react'
import gsap from 'gsap'
import { MapPin, Phone } from 'lucide-react'
import { Button } from '../components/Button'
import { NzMapSvg } from '../components/Motifs'

export const Contact: React.FC = () => {
  useEffect(() => {
    // Get all contact info cards
    const cards = document.querySelectorAll('.contact-card')
    
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2,
      },
    )
  }, [])

  return (
    <div className="bg-brand-warm-white min-h-screen">
      {/* Header */}
      <div className="bg-brand-black text-white py-20 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
          <NzMapSvg className="w-[400px] h-auto transform translate-x-1/4 -translate-y-1/4" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Contact Us
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="font-display font-bold text-2xl text-brand-black mb-6">
                Contact Our Sales Team
              </h3>
              <div className="space-y-6">
                <div className="contact-card flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-concrete flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-black text-sm uppercase tracking-wider mb-1">
                      Phone
                    </h4>
                    <p className="text-brand-slate text-sm">
                      <a
                        href="tel:0800PREMIER"
                        className="hover:text-brand-red transition-colors font-semibold"
                      >
                        0800 PREMIER (773643)
                      </a>
                    </p>
                  </div>
                </div>

                <div className="contact-card flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-concrete flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-black text-sm uppercase tracking-wider mb-1">
                      Address
                    </h4>
                    <p className="text-brand-slate text-sm">
                      17A Gabador Place, Mt. Wellington, Auckland, 1060
                    </p>
                  </div>
                </div>

                <div className="contact-card flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-concrete flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-black text-sm uppercase tracking-wider mb-1">
                      Postal
                    </h4>
                    <p className="text-brand-slate text-sm">
                      PO Box 132127, Penrose, Auckland 1061
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-brand-concrete p-8 md:p-12 shadow-sm">
              <h2 className="font-display font-bold text-3xl text-brand-black mb-8">
                Email Head Office
              </h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 bg-brand-warm-white border border-brand-concrete focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 bg-brand-warm-white border border-brand-concrete focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full p-3 bg-brand-warm-white border border-brand-concrete focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-slate mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full p-3 bg-brand-warm-white border border-brand-concrete focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <Button variant="primary" size="lg" type="submit" withArrow>
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}