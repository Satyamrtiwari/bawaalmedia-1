import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0D] text-white pt-16 sm:pt-20 pb-8 border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 4-column footer matching reference video */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14">
          <div className="space-y-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                {SITE_CONFIG.brand.shortName}
              </span>
              <span
                className="text-xl font-bold"
                style={{
                  fontFamily: 'var(--font-devanagari)',
                  color: 'var(--bawaal-accent)',
                }}
              >
                {SITE_CONFIG.brand.hindiMark}
              </span>
            </div>
            <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
              {SITE_CONFIG.brand.meaning}
            </p>
            <p className="text-xs text-zinc-500 pt-2">
              Copyright © {year} {SITE_CONFIG.brand.name}. All Rights Reserved.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-white">Links</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-white">Services</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              {SITE_CONFIG.contact.footerServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-sm font-bold text-white">Explore</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              {SITE_CONFIG.contact.footerOther.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant signature display wordmark spanning bottom like the reference video */}
        <div className="pt-4 border-t border-white/10 select-none text-center">
          <span
            className="font-display font-extrabold tracking-[-0.04em] leading-none text-[clamp(3.2rem,11.5vw,10.5rem)] block"
            style={{ color: 'var(--bawaal-accent)', opacity: 0.9 }}
          >
            {SITE_CONFIG.brand.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
