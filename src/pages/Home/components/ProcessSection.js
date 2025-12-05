import { MessageSquareDashed, Settings2, ShieldCheck, ArrowRight } from 'lucide-react';

const ProcessSection = () => {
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
  const steps = [
    {
      id: "01",
      icon: <MessageSquareDashed size={32} className="text-yellow-400" />,
      title: "Defines tu Necesidad",
      description: "Nos cuentas qué necesitas: 'Quiero churros, pizzas y bebidas para 500 personas'. Tú pones la idea, nosotros el plan.",
      highlight: "Personalización total",
      source: "Basado en el paso 1 del documento" // 
    },
    {
      id: "02",
      icon: <Settings2 size={32} className="text-blue-400" />,
      title: "Gestión Integral",
      description: "Nos encargamos de todo: selección de foodtrucks, trámites SEREMI, TE1 eléctrico y montaje del patio.",
      highlight: "Sin burocracia para ti",
      source: "Basado en el paso 2 del documento" // [cite: 10, 11, 12]
    },
    {
      id: "03",
      icon: <ShieldCheck size={32} className="text-green-400" />,
      title: "Supervisión y Disfrute",
      description: "Durante el evento, un supervisor coordina todo. Tú mantienes un solo punto de contacto y recibes una sola factura.",
      highlight: "Cero preocupaciones",
      source: "Basado en el paso 3 del documento" // [cite: 15, 16]
    }
  ];

  return (
    <section className="w-full bg-[#0a0a0a] py-24 px-4 md:px-8 font-sans text-white relative overflow-hidden">
      
      {/* Fondo decorativo sutil */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-600 via-yellow-700 to-yellow-950 opacity-90 pointer-events-none"></div>

      {/* HEADER */}
      <div className="max-w-4xl mx-auto text-center mb-20 relative z-10">
        <span className="text-xs font-bold tracking-[0.2em] text-gray-900 uppercase mb-4 block">
          Flujo de Trabajo
        </span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          De la idea al evento <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-300">
            en 3 simples pasos
          </span>
        </h2>
        <p className="text-gray-100 text-lg max-w-2xl mx-auto font-light">
          Simplificamos la logística gastronómica para que tú te enfoques en el éxito de tu evento.
        </p>
      </div>

      {/* STEPS GRID */}
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Línea conectora (Visible solo en desktop) */}
        <div className="hidden lg:block absolute top-24 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10"></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className="group relative bg-[#161616] border border-white/5 rounded-3xl p-8 hover:border-white/20 transition-all duration-500 hover:-translate-y-2"
            >
              
              {/* Número de Fondo (Watermark) */}
              <span className="absolute top-4 right-6 text-8xl font-bold text-white/5 group-hover:text-white/10 transition-colors select-none font-serif italic">
                {step.id}
              </span>

              {/* Icono Container */}
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-white/10 transition-colors shadow-lg shadow-black/50">
                {step.icon}
              </div>

              {/* Contenido */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors">
                {step.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-8 min-h-[80px]">
                {step.description}
              </p>

              {/* Footer de la tarjeta */}
              <div className="flex items-center justify-between border-t border-white/5 pt-6">
                <span className="text-xs font-medium text-gray-300 uppercase tracking-wider bg-white/5 px-3 py-1 rounded-full">
                  {step.highlight}
                </span>
                
                {/* Flecha indicadora (solo decorativa o funcional) */}
                {index !== 2 && (
                  <ArrowRight className="hidden lg:block text-gray-600 group-hover:text-white group-hover:translate-x-2 transition-all" size={20} />
                )}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* CTA Final Integrado */}
      <div className="mt-20 text-center relative z-10">
        <a
                  href="#contacto"
                  onClick={(e) => handleScroll(e, "contacto")}
                  
                >
        <button className="bg-white text-black px-8 py-4 rounded font-bold hover:bg-yellow-400 transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(253,224,71,0.3)]">
          Comenzar mi cotización
        </button>
        </a>
      </div>

    </section>
  );
};

export default ProcessSection;