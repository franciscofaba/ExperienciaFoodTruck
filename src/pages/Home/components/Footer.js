import { Instagram, Linkedin, Facebook, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white pt-20 pb-8 px-4 md:px-8 font-sans border-t border-white/5 overflow-hidden relative">
      
      {/* CONTENIDO PRINCIPAL (GRID) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 relative z-10">
        
        {/* COLUMNA 1: BRANDING (4 cols) */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold text-xs">FT</div>
            <span className="text-xl font-bold tracking-tight">Experiencia <span className="font-light">FoodTruck</span></span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            Transformamos la logística gastronómica de eventos masivos. 
            Gestión 360°, permisos sanitarios y operación impecable en un solo lugar.
          </p>
          <div className="flex gap-4 pt-2">
            <SocialButton icon={<Instagram size={18} />} />
            <SocialButton icon={<Linkedin size={18} />} />
            <SocialButton icon={<Facebook size={18} />} />
          </div>
        </div>

        {/* COLUMNA 2: NAVEGACIÓN (2 cols) */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Explora</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <FooterLink text="Inicio" />
            <FooterLink text="Nuestra Flota" />
            <FooterLink text="Cómo Funciona" />
            <FooterLink text="Sobre Nosotros" />
          </ul>
        </div>

        {/* COLUMNA 3: SERVICIOS (3 cols) */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Servicios</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
              Producción de Patios de Comida
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
              Gestión Permisos SEREMI
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
              Logística Eléctrica (T1)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
              Supervisión en Terreno
            </li>
          </ul>
        </div>

        {/* COLUMNA 4: CONTACTO RÁPIDO (3 cols) */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white">Ubicación</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-gray-400 text-sm">
              <MapPin size={18} className="text-yellow-500 shrink-0 mt-0.5" />
              <p>Cobertura en toda la Región Metropolitana y eventos especiales en regiones.</p>
            </div>
            <button className="text-sm text-white border-b border-yellow-500 pb-1 hover:text-yellow-400 transition-colors flex items-center gap-1 group">
              Ver zona de cobertura 
              <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>

      {/* TEXTO GIGANTE DE FONDO (EFFECT) */}
      <div className="w-full flex justify-center items-center overflow-hidden opacity-10 select-none pointer-events-none absolute bottom-0 left-0 right-0">
        <span className="text-[12vw] md:text-[14vw] font-bold leading-none text-white whitespace-nowrap tracking-tighter">
          EXPERIENCIA
        </span>
      </div>

      {/* BARRA INFERIOR (COPYRIGHT) */}
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
        <p className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Experiencia FoodTruck SpA. Todos los derechos reservados.
        </p>
        <div className="flex gap-6 text-xs text-gray-500">
          <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
        </div>
      </div>

    </footer>
  );
};

// Sub-componentes para mantener el código limpio

const SocialButton = ({ icon }) => (
  <a 
    href="#" 
    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:border-white transition-all duration-300"
  >
    {icon}
  </a>
);

const FooterLink = ({ text }) => (
  <li>
    <a href="#" className="hover:text-yellow-400 transition-colors flex items-center gap-2 group">
      {text}
    </a>
  </li>
);

export default Footer;