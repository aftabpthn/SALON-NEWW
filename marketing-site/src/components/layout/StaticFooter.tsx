import Link from "next/link";

export function StaticFooter() {
  return (
    <footer className="static-footer-fallback aura-footer bg-[linear-gradient(180deg,#1A0E38_0%,#120727_100%)] text-white/80 pt-16 pb-12 relative z-10 px-4 sm:px-6 lg:px-10 border-t border-white/10">
      <div className="mx-auto max-w-[84rem]">
        {/* Brand & Introduction */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Link href="/" className="group inline-flex items-center gap-2.5 rounded-xl">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-base font-bold text-[#2D176F] shadow-sm" aria-hidden="true">
                A
              </span>
              <span className="text-xl font-bold tracking-tight text-white">Aura</span>
            </Link>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30">
              Salon OS
            </span>
          </div>
          <p className="max-w-2xl text-xs sm:text-sm text-white/70 leading-relaxed">
            The connected operating system for salons, spas, and aesthetic clinics. Fast 5-second GST billing, 0% commission online booking, automated WhatsApp marketing, and recipe-level inventory control.
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/demo"
              className="rounded-full bg-white px-5 py-2 text-xs font-bold text-[#2D176F] hover:bg-neutral-100 transition-colors"
            >
              Book Live Demo
            </Link>
            <Link
              href="/pricing"
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
            >
              Pricing
            </Link>
          </div>
        </div>

        {/* 5-Column Semantic Link Grid for Search Engines & Users */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-10 border-b border-white/10 text-xs">
          {/* Col 1: Core Solutions */}
          <div>
            <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-purple-400 pl-2">
              Salon Solutions
            </h3>
            <ul className="space-y-2 text-white/70">
              <li><Link href="/salon-pos-software" className="hover:text-white transition-colors">Salon POS Software</Link></li>
              <li><Link href="/salon-crm-software" className="hover:text-white transition-colors">Salon CRM Software</Link></li>
              <li><Link href="/salon-booking-software" className="hover:text-white transition-colors">Salon Booking Software</Link></li>
              <li><Link href="/salon-management-software" className="hover:text-white transition-colors">Salon Management Software</Link></li>
              <li><Link href="/beauty-salon-software" className="hover:text-white transition-colors">Beauty Salon Software</Link></li>
              <li><Link href="/spa-management-software" className="hover:text-white transition-colors">Spa Management Software</Link></li>
              <li><Link href="/hair-salon-software" className="hover:text-white transition-colors">Hair Salon Software</Link></li>
              <li><Link href="/nail-salon-software" className="hover:text-white transition-colors">Nail Salon Software</Link></li>
              <li><Link href="/skin-clinic-software" className="hover:text-white transition-colors">Skin Clinic Software</Link></li>
              <li><Link href="/bridal-salon-software" className="hover:text-white transition-colors">Bridal Salon Software</Link></li>
              <li><Link href="/salon-inventory-software" className="hover:text-white transition-colors">Salon Inventory Software</Link></li>
              <li><Link href="/barber-shop-software" className="hover:text-white transition-colors">Barber Shop Software</Link></li>
              <li><Link href="/salon-franchise-software" className="hover:text-white transition-colors">Salon Franchise Software</Link></li>
              <li><Link href="/salon-chain-software" className="hover:text-white transition-colors">Salon Chain Software</Link></li>
              <li><Link href="/best-salon-software-in-india" className="hover:text-amber-300 font-semibold text-purple-200 transition-colors">★ Best Salon Software India</Link></li>
            </ul>
          </div>

          {/* Col 2: Platform & Features */}
          <div>
            <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-purple-400 pl-2">
              Platform & Features
            </h3>
            <ul className="space-y-2 text-white/70">
              <li><Link href="/platform" className="hover:text-white transition-colors">Platform Architecture</Link></li>
              <li><Link href="/owner-crm" className="hover:text-white transition-colors">Owner CRM & Analytics</Link></li>
              <li><Link href="/staff-app" className="hover:text-white transition-colors">Stylist & Staff App</Link></li>
              <li><Link href="/customer-app" className="hover:text-white transition-colors">Customer Booking App</Link></li>
              <li><Link href="/workflows" className="hover:text-white transition-colors">Connected Workflows</Link></li>
              <li><Link href="/compare" className="hover:text-white transition-colors">Why Aura (Compare)</Link></li>
              <li><Link href="/features" className="hover:text-white transition-colors">All Features Directory</Link></li>
              <li><Link href="/features/appointments" className="hover:text-white transition-colors">Online Booking & Calendar</Link></li>
              <li><Link href="/features/billing" className="hover:text-white transition-colors">GST POS & Smart Checkout</Link></li>
              <li><Link href="/features/client-crm" className="hover:text-white transition-colors">Client 360 & Loyalty</Link></li>
              <li><Link href="/features/staff-management" className="hover:text-white transition-colors">Staff Commission Engine</Link></li>
              <li><Link href="/features/inventory" className="hover:text-white transition-colors">Recipe Inventory Control</Link></li>
              <li><Link href="/features/marketing-ai" className="hover:text-white transition-colors">WhatsApp Marketing AI</Link></li>
            </ul>
          </div>

          {/* Col 3: Resources & Tools */}
          <div>
            <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-purple-400 pl-2">
              Resources & Tools
            </h3>
            <ul className="space-y-2 text-white/70">
              <li><Link href="/blog" className="hover:text-white transition-colors">Salon Growth Blog</Link></li>
              <li><Link href="/calculators" className="hover:text-white transition-colors">Salon Business Calculators</Link></li>
              <li><Link href="/templates" className="hover:text-white transition-colors">Free Salon SOPs & Checklists</Link></li>
              <li><Link href="/glossary" className="hover:text-white transition-colors">Salon Industry Glossary</Link></li>
              <li><Link href="/case-studies" className="hover:text-white transition-colors">Customer Case Studies</Link></li>
              <li><Link href="/resources" className="hover:text-white transition-colors">Resource Knowledge Hubs</Link></li>
              <li><Link href="/solutions" className="hover:text-white transition-colors">Solutions Directory</Link></li>
              <li><Link href="/use-cases" className="hover:text-white transition-colors">Operational Use Cases</Link></li>
              <li><Link href="/integrations" className="hover:text-white transition-colors">Integrations & API</Link></li>
              <li><Link href="/for" className="hover:text-white transition-colors">Solutions by Salon Role</Link></li>
              <li><Link href="/customers" className="hover:text-white transition-colors">Customer Stories</Link></li>
              <li><Link href="/product-tour" className="hover:text-white transition-colors">Interactive Product Tour</Link></li>
            </ul>
          </div>

          {/* Col 4: Top Indian City Hubs */}
          <div>
            <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-purple-400 pl-2">
              City Locations
            </h3>
            <ul className="space-y-2 text-white/70">
              <li><Link href="/salon-software" className="hover:text-white font-semibold text-purple-200 transition-colors">All Cities Directory →</Link></li>
              <li><Link href="/salon-software/delhi" className="hover:text-white transition-colors">Delhi NCR Salons</Link></li>
              <li><Link href="/salon-software/mumbai" className="hover:text-white transition-colors">Mumbai Salons</Link></li>
              <li><Link href="/salon-software/bangalore" className="hover:text-white transition-colors">Bengaluru Salons</Link></li>
              <li><Link href="/salon-software/hyderabad" className="hover:text-white transition-colors">Hyderabad Salons</Link></li>
              <li><Link href="/salon-software/pune" className="hover:text-white transition-colors">Pune Salons</Link></li>
              <li><Link href="/salon-software/chennai" className="hover:text-white transition-colors">Chennai Salons</Link></li>
              <li><Link href="/salon-software/kolkata" className="hover:text-white transition-colors">Kolkata Salons</Link></li>
              <li><Link href="/salon-software/ahmedabad" className="hover:text-white transition-colors">Ahmedabad Salons</Link></li>
              <li><Link href="/salon-software/jaipur" className="hover:text-white transition-colors">Jaipur Salons</Link></li>
              <li><Link href="/salon-software/chandigarh" className="hover:text-white transition-colors">Chandigarh Salons</Link></li>
              <li><Link href="/salon-software/lucknow" className="hover:text-white transition-colors">Lucknow Salons</Link></li>
              <li><Link href="/salon-software/indore" className="hover:text-white transition-colors">Indore Salons</Link></li>
            </ul>
          </div>

          {/* Col 5: Company, Support & Trust */}
          <div>
            <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-4 border-l-2 border-purple-400 pl-2">
              Company & Trust
            </h3>
            <ul className="space-y-2 text-white/70">
              <li><Link href="/about" className="hover:text-white transition-colors">About Aura</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing Plans</Link></li>
              <li><Link href="/demo" className="hover:text-white transition-colors">Schedule a Demo</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link href="/help" className="hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
              <li><Link href="/security" className="hover:text-white transition-colors">Security & Compliance</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-white transition-colors">Editorial Policy</Link></li>
              <li><Link href="/authors/aura-editorial-team" className="hover:text-white transition-colors">Editorial Team</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-6 flex flex-col gap-3 text-xs text-white/50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white/65">
            <p>
              <span className="font-semibold text-white/85">AuraShine Infotech</span> — Office No. 187, Ground Floor, Raghuleela Mall, Boraspada Road, Kandivali West, Mumbai, Maharashtra, India
            </p>
            <a href="mailto:info@aurashinecrm.com" className="text-purple-200 hover:text-white transition-colors shrink-0">
              info@aurashinecrm.com
            </a>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Aura Salon CRM/POS (AuraShine Infotech). All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <span>•</span>
              <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
              <span>•</span>
              <Link href="/security" className="hover:text-white transition-colors">Security</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
