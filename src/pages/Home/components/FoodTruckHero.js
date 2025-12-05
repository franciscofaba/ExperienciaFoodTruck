import { ArrowRight, CheckCircle2 } from "lucide-react";

const FoodTruckHero = () => {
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
        behavior: "smooth",
      });
    }
  };

  return (
    // CAMBIO 1: Usamos 'min-h-screen' en lugar de 'h-screen' fijo.
    // Esto permite que en móviles el contenido empuje hacia abajo si falta espacio,
    // mientras que en desktop ocupa toda la pantalla.
    <div className="relative w-full min-h-screen font-sans text-white bg-black overflow-x-hidden">
      {/* 1. IMAGEN DE FONDO */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: "url('/foodtruck_2.png')",
          // Fix para móviles antiguos para asegurar que el fondo cubra todo
          backgroundAttachment: "scroll",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
      </div>

      {/* 3. CONTENIDO PRINCIPAL */}
      {/* CAMBIO 2: Padding vertical grande en móvil (py-24) para evitar solapamiento con navbar */}
      {/* Usamos 'lg:h-screen' para recuperar el centrado vertical perfecto solo en pantallas grandes */}
      <main className="relative z-10 w-full px-4 py-24 md:px-8 lg:py-0 lg:h-screen flex items-center justify-center max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center lg:items-end w-full">
          {/* COLUMNA IZQUIERDA: Texto Principal */}
          <div className="lg:col-span-7 space-y-4 md:space-y-6 text-center lg:text-left">
            <h1 className="leading-tight md:leading-none">
              <span className="block font-serif italic text-yellow-400 mb-2 opacity-90 text-4xl md:text-3xl lg:text-5xl">
                Experiencia Foodtruck
              </span>
              {/* CAMBIO 3: Escala de texto fluida (3xl -> 5xl -> 8xl) */}
              <span className="block font-bold tracking-tight text-white text-4xl md:text-6xl lg:text-8xl">
                Gestión Integral <br className="hidden md:block" /> de
                Foodtrucks
              </span>
            </h1>

            <p className="text-base md:text-lg text-gray-200 font-light leading-relaxed border-l-4 border-yellow-500 pl-4 mx-auto lg:mx-0 max-w-lg lg:max-w-xl text-left">
              Olvídate de coordinar proveedores uno a uno. Centralizamos la
              selección, logística eléctrica y documentación sanitaria (SEREMI)
              para crear patios de comida impecables.
            </p>
          </div>

          {/* COLUMNA DERECHA: Tarjeta Flotante */}
          <div className="lg:col-span-5 w-full mt-4 lg:mt-0">
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 shadow-2xl">
              {/* Badge Superior */}
              <div className="inline-flex items-center gap-2 bg-white text-black px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-6">
                <CheckCircle2 size={14} className="text-green-600" />
                Solución 360°
              </div>

              {/* Título de la tarjeta */}
              <div className="border-b border-white/20 pb-4 mb-4">
                <p className="text-sm text-gray-300 uppercase tracking-widest mb-1">
                  Disponible para
                </p>
                <p className="text-lg md:text-xl font-semibold">
                  Festivales / Corporativos / Bodas
                </p>
              </div>

              {/* Pills / Categorías - Ajuste de espaciado */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 rounded-full border border-white/30 text-[10px] md:text-xs hover:bg-white/20 transition cursor-default">
                  Tramitaciónes
                </span>
                <span className="px-3 py-1 rounded-full border border-white/30 text-[10px] md:text-xs hover:bg-white/20 transition cursor-default">
                  Logística
                </span>
                <span className="px-3 py-1 rounded-full border border-white/30 text-[10px] md:text-xs hover:bg-white/20 transition cursor-default">
                  Gastronomía{" "}
                </span>
              </div>

              {/* Footer de la tarjeta con Precio/CTA */}
              {/* CAMBIO 4: Flex direction column en móvil, row en desktop */}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">
                    Servicio integral
                  </p>
                  <p className="text-2xl md:text-3xl font-bold text-white">
                    Cotizar <span className="text-yellow-400">Ahora</span>
                  </p>
                </div>
                <a
                  href="#contacto"
                  onClick={(e) => handleScroll(e, "contacto")}
                  
                >
                  <button className="w-full sm:w-auto bg-orange-700 hover:bg-red-700 text-white px-6 py-3 md:py-4 rounded font-semibold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-red-900/50 group text-sm md:text-base">
                    Solicitar Propuesta
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </a>
              </div>
            </div>

            {/* Crédito pequeño */}
            <div className="text-right mt-4 flex justify-end items-center gap-2 opacity-60"></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FoodTruckHero;
