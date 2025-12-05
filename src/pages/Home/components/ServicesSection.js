import { FileCheck, HardHat, Zap, ClipboardCheck, Check } from "lucide-react";

const ServicesSection = () => {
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
  const services = [
    {
      id: 1,
      title: "Producción & Montaje",
      subtitle: "Diseño del Espacio",
      description:
        "Transformamos un espacio vacío en un patio de comidas funcional y atractivo. Nos encargamos de la instalación física y la distribución estratégica.",
      icon: <HardHat size={28} className="text-yellow-400" />,
      features: [
        "Diseño del layout gastronómico", // [cite: 19]
        "Montaje y desmontaje de zonas", //
        "Coordinación de proveedores", // [cite: 11]
        "Gestión de residuos y limpieza", // Inferido de "sanitización" [cite: 19]
      ],
    },
    {
      id: 2,
      title: "Gestión Documental",
      subtitle: "Blindaje Legal & Sanitario",
      description:
        "El pilar de nuestra tranquilidad. Gestionamos toda la burocracia técnica para evitar multas, clausuras o rechazos municipales.",
      icon: <FileCheck size={28} className="text-blue-400" />,
      features: [
        "Resoluciones sanitarias", // [cite: 21]
        "Carpetas técnicas consolidadas", // [cite: 21]
        "Certificación eléctrica TE1", // [cite: 22]
        "Permisos municipales y de recinto", // [cite: 23]
      ],
    },
    {
      id: 3,
      title: "Logística Técnica",
      subtitle: "Energía & Suministros",
      description:
        "Aseguramos que los carros operen sin interrupciones. Calculamos consumos y proveemos la infraestructura necesaria.",
      icon: <Zap size={28} className="text-orange-400" />,
      features: [
        "Cálculo de cargas eléctricas", // [cite: 19]
        "Provisión de generadores", // [cite: 13]
        "Certificación de gas (TC6)", // [cite: 22]
        "Conectividad y empalmes seguros",
      ],
    },
    {
      id: 4,
      title: "Operación en Terreno",
      subtitle: "Supervisión 24/7",
      description:
        "Durante el evento, somos tus ojos en el patio de comidas. Resolvemos imprevistos en tiempo real para que tú disfrutes el evento.",
      icon: <ClipboardCheck size={28} className="text-green-400" />,
      features: [
        "Supervisor a cargo durante el evento", // [cite: 15, 19]
        "Control de calidad y servicio",
        "Punto único de contacto", // [cite: 16]
        "Informes consolidados post-evento", // [cite: 24]
      ],
    },
  ];

  return (
    <section className="w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-900 via-yellow-800 to-yellow-500 opacity-90 text-white py-24 px-4 md:px-8 font-sans relative">
      {/* Fondo decorativo: Líneas sutiles */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>
      </div>

      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-20 text-center relative z-10">
        <span className="text-yellow-500 font-bold tracking-[0.2em] text-xs uppercase mb-4 block">
          Nuestra Propuesta de Valor
        </span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Servicios <br />
          <span className="font-serif italic text-neutral-100">
            Integrales y Técnicos
          </span>
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto font-light">
          No solo llevamos comida. Llevamos la infraestructura, los permisos y
          la tranquilidad operativa que tu evento necesita.
        </p>
      </div>
      <div className="mt-20 text-center relative z-10 mb-10">
        <a href="#contacto" onClick={(e) => handleScroll(e, "contacto")}>
          <button className="bg-white text-black px-8 py-4 rounded font-bold hover:bg-yellow-400 transition-colors duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(253,224,71,0.3)]">
            Comenzar mi cotización
          </button>
        </a>
      </div>
      {/* GRID DE SERVICIOS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {services.map((service) => (
          <div
            key={service.id}
            className="group bg-[#161616] border border-white/5 rounded-3xl p-8 hover:border-white/20 hover:bg-[#1a1a1a] transition-all duration-500 relative overflow-hidden"
          >
            {/* Efecto Glow al Hover */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-yellow-500/10 transition-colors duration-500"></div>

            <div className="flex flex-col h-full">
              {/* Encabezado Card */}

              {/* Títulos */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">
                  {service.subtitle}
                </p>
              </div>

              {/* Descripción */}
              <p className="text-gray-400 leading-relaxed mb-8 border-b border-white/5 pb-8">
                {service.description}
              </p>

              {/* Lista de Features (Checklist) */}
              <ul className="space-y-3 mt-auto">
                {service.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-1 text-sm text-gray-300"
                  >
                    <div className="mt-0.5 min-w-[18px] h-[18px] rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
                      <Check size={10} className="text-green-500" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
