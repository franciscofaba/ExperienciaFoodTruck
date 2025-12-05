import { Search, Menu } from 'lucide-react';

function Navbar() {
  
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      // Ajustamos el offset (80px) para que el Navbar fijo no tape el título de la sección
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    // CAMBIOS CLAVE:
    // 1. 'fixed' en lugar de 'absolute' para que se pegue a la pantalla.
    // 2. 'bg-black/90' y 'backdrop-blur-md' para que sea legible al hacer scroll sobre otros contenidos.
    // 3. 'border-b border-white/5' para separarlo sutilmente del resto.
    <div className="fixed top-0 left-0 w-full z-50 text-white bg-black/10 backdrop-blur-md border-b border-white/5 shadow-lg transition-all duration-300">
      <nav className="flex justify-between items-center px-4 md:px-8 py-4 max-w-7xl mx-auto">
        
        {/* LOGO */}
        <a href="#inicio" onClick={(e) => handleScroll(e, 'inicio')} className="flex items-center gap-2 group cursor-pointer">
          <div className="w-20 h-20  rounded-full flex items-center bg-cover bg-center justify-center text-black font-bold text-xs group-hover:bg-yellow-400 transition-colors" style={{
          backgroundImage: "url('/logo_3.png')",
          
        }}>
            
          </div>
          <span className="text-lg md:text-xl font-bold tracking-tight">
            Experiencia <span className="font-light">FoodTruck</span>
          </span>
        </a>

        {/* LINKS DESKTOP */}
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <a href="#inicio" onClick={(e) => handleScroll(e, 'inicio')} className="hover:text-yellow-400 transition-colors">Inicio</a>
          <a href="#servicios" onClick={(e) => handleScroll(e, 'servicios')} className="hover:text-yellow-400 transition-colors">Servicios</a>
          <a href="#flota" onClick={(e) => handleScroll(e, 'flota')} className="hover:text-yellow-400 transition-colors">Menú & Flota</a>
          <a href="#nosotros" onClick={(e) => handleScroll(e, 'nosotros')} className="hover:text-yellow-400 transition-colors">Nosotros</a>
        </div>

        {/* ICONOS & CTA */}
        <div className="flex items-center gap-4">
          <a 
            href="#contacto"
            onClick={(e) => handleScroll(e, 'contacto')} 
            className="hidden md:block text-xs font-semibold opacity-90 uppercase tracking-widest hover:text-yellow-400 transition-colors cursor-pointer bg-white/10 px-4 py-2 rounded-full border border-white/5 hover:bg-white/20"
          >
            Cotizar
          </a>
          
          <button className="p-2 rounded-full hover:bg-white/10 transition">
            <Search size={20} />
          </button>
          
          <button className="md:hidden p-2 hover:text-yellow-400 transition">
            <Menu size={24} />
          </button>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;