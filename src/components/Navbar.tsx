import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X, Phone, ShoppingCart, Clock } from 'lucide-react';
import { COMPANY_DATA } from '../data/companyData';
import { assetPath } from '../utils/assetPath';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen || !window.matchMedia('(max-width: 1023px)').matches) {
      return;
    }

    const scrollY = window.scrollY;
    const previousStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';

    return () => {
      document.body.style.position = previousStyles.position;
      document.body.style.top = previousStyles.top;
      document.body.style.left = previousStyles.left;
      document.body.style.right = previousStyles.right;
      document.body.style.width = previousStyles.width;
      window.scrollTo(0, scrollY);
    };
  }, [mobileMenuOpen]);

  const handleMobileAnchorNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#') || !window.matchMedia('(max-width: 1023px)').matches) return;

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    event.preventDefault();
    setMobileMenuOpen(false);

    // Wait for the mobile drawer to unlock the page before measuring and scrolling.
    window.setTimeout(() => {
      const startY = window.scrollY;
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 64;
      const sectionPaddingTop = Number.parseFloat(window.getComputedStyle(target).paddingTop) || 0;
      const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY + sectionPaddingTop - headerHeight - 4);
      const distance = targetY - startY;
      const duration = Math.min(1300, Math.max(500, Math.abs(distance) * 0.3));
      const startTime = performance.now();

      window.history.replaceState(null, '', href);

      const animateScroll = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = progress < 0.5
          ? 4 * progress ** 3
          : 1 - ((-2 * progress + 2) ** 3) / 2;

        window.scrollTo(0, startY + distance * easedProgress);
        if (progress < 1) window.requestAnimationFrame(animateScroll);
      };

      window.requestAnimationFrame(animateScroll);
    }, 0);
  };
  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sedes', href: '#sedes' },
    { name: 'Promociones', href: '#promociones' },
    { name: 'Cafeterías', href: '#cafeterias' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Sostenibilidad', href: '#sostenibilidad' },
    { name: 'Trabaja con nosotros', href: '#trabaja' },
    { name: 'Portal', href: 'https://empleados.supermercadobetel.co/'},

  ];

  return (
    <>
      {/* Top Banner Alert with Betel Lime & Orange Accents */}
      <div className="bg-gradient-to-r from-lime-900 via-emerald-900 to-slate-900 text-white text-xs sm:text-sm py-2 px-4 font-medium border-b border-lime-500/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
            </span>
            <span>
              <strong className="text-lime-300">¡{COMPANY_DATA.years} años contigo!</strong> Domicilios y servicio nocturno en sedes seleccionadas
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1 text-slate-200">
              <Clock className="w-3.5 h-3.5 text-orange-400" /> Sedes 24h & Ventanilla
            </span>
            <span className="opacity-40">|</span>
            <a
              href={`https://api.whatsapp.com/send/?phone=57${COMPANY_DATA.generalPhone}&text=${encodeURIComponent(COMPANY_DATA.whatsappMessage)}&type=phone_number&app_absent=0`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1 text-orange-300 cursor-pointer font-bold"
            >
              <Phone className="w-3.5 h-3.5" /> Atención: 317 679 7058
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/95 backdrop-blur-md shadow-md py-2.5'
            : 'bg-slate-900 py-3.5 border-b border-slate-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex min-h-16 items-center justify-between">
            {/* Logo */}
            <a href="#top" onClick={(event) => handleMobileAnchorNavigation(event, "#top")} aria-label="Volver al inicio de la página" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 group lg:static lg:translate-x-0 lg:mr-4 xl:mr-6">
              <img
                src={assetPath('/logo.png')}
                alt="Supermercados Betel"
                className="h-16 sm:h-20 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-3 xl:gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="whitespace-nowrap text-xs font-bold text-slate-200 hover:text-lime-400 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-500 hover:after:w-full after:transition-all xl:text-sm"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Buttons in Betel Orange & Lime */}
            <div className="hidden sm:flex items-center gap-3 shrink-0 lg:ml-4 xl:ml-6">
              <a
                href="https://carrito.supermercadobetel.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-3 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-orange-500/30 hover:shadow-orange-500/50 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer xl:px-5 animate-betel-shimmer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Carrito de compras</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="https://carrito.supermercadobetel.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden p-2 rounded-lg bg-orange-500/20 text-orange-400 hover:bg-orange-500/30"
                aria-label="Carrito de compras"
              >
                <ShoppingCart className="w-5 h-5" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-200 hover:text-lime-400 hover:bg-slate-800 focus:outline-none"
                aria-label="Abrir Menú"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-800 bg-slate-900 px-4 pb-6 pt-4 shadow-xl animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => { handleMobileAnchorNavigation(event, link.href); setMobileMenuOpen(false); }}
                  className="px-3 py-2.5 rounded-lg text-base font-bold text-slate-200 hover:bg-slate-800 hover:text-lime-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-800 mt-2 flex flex-col gap-2">
                <a
                  href={`https://api.whatsapp.com/send/?phone=57${COMPANY_DATA.generalPhone}&text=${encodeURIComponent(COMPANY_DATA.whatsappMessage)}&type=phone_number&app_absent=0`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-800 text-white py-3 rounded-xl font-bold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Atención general · 317 679 7058</span>
                </a>
                <a
                  href="https://carrito.supermercadobetel.co/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 rounded-xl font-bold shadow-md"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Carrito de compras</span>
                </a>
                <a
                  href={`tel:${COMPANY_DATA.generalPhone}`}
                  className="w-full flex items-center justify-center gap-2 bg-slate-800 text-slate-200 py-2.5 rounded-xl font-semibold"
                >
                  <Phone className="w-4 h-4 text-lime-700" />
                  <span>Llamar: {COMPANY_DATA.generalPhone}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
        {/* Barra de progreso de lectura sutil */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-transparent overflow-hidden pointer-events-none">
          <div
            className="h-full bg-gradient-to-r from-lime-500 via-emerald-500 to-orange-500 transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>
    </>
  );
}
