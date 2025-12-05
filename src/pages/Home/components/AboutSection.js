import { Target, ShieldCheck, Users, Quote } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="w-full bg-[#0a0a0a] text-white py-24 px-4 md:px-8 font-sans relative overflow-hidden">
      {/* Elemento de fondo decorativo (Patrón de puntos) */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* --- COLUMNA IZQUIERDA: Narrativa --- */}
        <div className="space-y-8">
          <div>
            <span className="text-yellow-500 font-bold tracking-widest text-xs uppercase mb-2 block">
              Sobre Nosotros
            </span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Más que comida, <br />
              <span className="font-serif italic text-gray-400">
                somos logística.
              </span>
            </h2>
          </div>

          <div className="space-y-6 text-gray-300 text-lg font-light leading-relaxed">
            <p>
              <strong className="text-white font-medium">
                Experiencia FoodTruck
              </strong>{" "}
              nace con una misión clara: profesionalizar la gastronomía sobre
              ruedas. Entendemos que para una productora o un municipio, la
              comida es solo una pieza del rompecabezas, pero una que puede
              arruinar el evento si falla.
            </p>
            <p>
              Por eso, transformamos el caos de coordinar múltiples proveedores
              en un{" "}
              <span className="text-white border-b border-yellow-500/50">
                servicio integral 360°
              </span>
              . No solo arrendamos carros; gestionamos la experiencia completa,
              desde el diseño del espacio hasta la tramitación de permisos
              sanitarios y eléctricos.
            </p>
          </div>

          {/* Cita destacada (Basada en cite: 4) */}
          <div className="bg-[#161616] border-l-4 border-yellow-500 p-6 rounded-r-xl mt-8">
            <Quote className="text-yellow-500 mb-2 opacity-50" size={24} />
            <p className="text-white font-medium italic">
              "Nuestro objetivo principal es que el cliente no se preocupe por
              nada, centralizando toda la coordinación y documentación en un
              solo proveedor.""
            </p>
          </div>
        </div>

        {/* --- COLUMNA DERECHA: Visual & Valores --- */}
        <div className="relative">
          {/* Imagen Principal */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
            <img
              src="/Logistica.jpeg"
              alt="Equipo FoodTruck trabajando"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Overlay sutil */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          </div>

          {/* Tarjeta Flotante: Pilares de Valor */}
          <div className="absolute -bottom-6 -left-6 md:left-auto md:-right-10 bg-[#1A1A1A] p-6 md:p-8 rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-xs md:max-w-sm">
            <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">
              Nuestros Pilares
            </h3>

            <ul className="space-y-5">
              <li className="flex gap-4 items-start group">
                <div className="mt-1 bg-blue-500/10 p-2 rounded-lg group-hover:bg-blue-500 transition-colors duration-300">
                  <Target
                    size={20}
                    className="text-blue-400 group-hover:text-white transition-colors"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    Gestión Centralizada
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Un solo punto de contacto para todo el patio de comidas.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 items-start group">
                <div className="mt-1 bg-green-500/10 p-2 rounded-lg group-hover:bg-green-500 transition-colors duration-300">
                  <ShieldCheck
                    size={20}
                    className="text-green-400 group-hover:text-white transition-colors"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    Cumplimiento Total
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Normativa sanitaria y técnica garantizada.
                  </p>
                </div>
              </li>

              <li className="flex gap-4 items-start group">
                <div className="mt-1 bg-yellow-500/10 p-2 rounded-lg group-hover:bg-yellow-500 transition-colors duration-300">
                  <Users
                    size={20}
                    className="text-yellow-400 group-hover:text-white transition-colors"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    Supervisión en Terreno
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Operación monitoreada durante todo el evento.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
