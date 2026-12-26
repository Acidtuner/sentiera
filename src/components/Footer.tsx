import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <img
              src="/sentiera-logo-grey.svg"
              alt="Sentiera"
              className="h-8 w-auto brightness-0 invert opacity-80"
            />
            <p className="mt-4 font-sans text-lg font-semibold text-white">Sentiera Technologies Limited</p>
            <p className="mt-4 font-sans text-sm leading-relaxed">
              Masdar City Free Zone<br />
              Abu Dhabi<br />
              United Arab Emirates
            </p>
            <p className="mt-4 font-mono text-[11px] text-slate-500 uppercase tracking-wide">
              The intelligence pathway
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Navigate</p>
            <ul className="mt-4 space-y-2 font-sans text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Sentiera</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/services/branding-gtm" className="hover:text-white transition-colors">Branding and GTM</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/products/sourza" className="hover:text-white transition-colors">Sourza</Link></li>
              <li><Link href="/cortex" className="hover:text-white transition-colors">Cortex</Link></li>
              <li><Link href="/aeo-agency-abu-dhabi" className="hover:text-white transition-colors">AEO agency in Abu Dhabi and Dubai</Link></li>
              <li><Link href="/ai-visibility-retainer-gcc" className="hover:text-white transition-colors">AI visibility retainer</Link></li>
              <li><Link href="/use-cases" className="hover:text-white transition-colors">Use Cases</Link></li>
              <li><Link href="/resources" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Contact</p>
            <ul className="mt-4 space-y-2 font-sans text-sm">
              <li><a href="mailto:hello@sentieratech.com" className="hover:text-white transition-colors">hello@sentieratech.com</a></li>
              <li><a href="tel:+971585737464" className="hover:text-white transition-colors">+971 58 573 7464</a></li>
            </ul>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-slate-500">Legal</p>
            <ul className="mt-4 space-y-2 font-sans text-sm">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} Sentiera Technologies Limited. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">Masdar City · Abu Dhabi · UAE</p>
        </div>
      </div>
    </footer>
  );
}
