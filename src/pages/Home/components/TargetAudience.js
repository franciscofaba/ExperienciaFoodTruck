import { Tent, Building2, PartyPopper, ArrowUpRight } from 'lucide-react';

const TargetAudience = () => {
  
  const clients = [
    {
      id: 1,
      category: "Productoras & Festivales",
      icon: <Tent className="text-yellow-400" size={24} />,
      image: "/carro_3.jpg",
      description: "Grandes volúmenes y logística compleja.",
      tags: ["Festivales Masivos", "Agencias BTL", "Conciertos"],
      source: "Basado en cite: 41, 42" 
    },
    {
      id: 2,
      category: "Sector Público",
      icon: <Building2 className="text-blue-400" size={24} />,
      image: "/carro_1.jpg",
      description: "Cumplimiento normativo y gestión ciudadana.",
      tags: ["Municipalidades", "Ferias Comunales", "Carnavales"],
      source: "Basado en cite: 43, 44"
    },
    {
      id: 3,
      category: "Social & Corporativo",
      icon: <PartyPopper className="text-pink-400" size={24} />,
      image: "/carro_4.jpg",
      description: "Experiencias únicas y atención al detalle.",
      tags: ["Matrimonios", "Eventos de Empresa", "Cumpleaños"],
      source: "Basado en cite: 45"
    }
  ];

  return (
    <section className="w-full bg-[#050505] py-24 px-4 md:px-8 font-sans text-white">
      
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">
            Nuestros Aliados
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-none">
            Soluciones para <br />
            <span className="font-serif italic text-yellow-500">cada escala</span>
          </h2>
        </div>
        <p className="text-gray-400 max-w-md text-sm md:text-base leading-relaxed pb-2 border-b border-gray-800">
          Ya sea un mega festival o una celebración íntima, adaptamos nuestra flota y logística a tu necesidad[cite: 39].
        </p>
      </div>

      {/* GRID DE CLIENTES */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {clients.map((client) => (
          <div 
            key={client.id}
            className="group relative h-[500px] rounded-3xl overflow-hidden border border-white/5 bg-[#101010] cursor-pointer"
          >
            
            {/* IMAGEN DE FONDO CON ZOOM AL HOVER */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${client.image})` }}
            />
            
            {/* OVERLAY GRADIENTE (Oscuro abajo, claro arriba) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-80" />

            {/* CONTENIDO DE LA TARJETA */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              
              {/* Top: Icono y Flecha */}
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                  {client.icon}
                </div>
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              {/* Bottom: Info */}
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-2xl font-bold text-white mb-2 ">
                  {client.category}
                </h3>
                <p className="text-gray-300 text-sm mb-6 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {client.description}
                </p>

                {/* Tags / Lista de ejemplos */}
                <div className="flex flex-wrap gap-1">
                  {client.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 rounded-full border border-white/20 bg-white/5 text-xs text-gray-200 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* BARRA INFERIOR DE CONFIANZA (Opcional) */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-wrap gap-8 justify-center md:justify-start opacity-50 grayscale hover:grayscale-0 transition-all">
         {/* Aquí podrías poner logos de clientes reales en el futuro */}
         <span className="text-sm font-semibold tracking-widest uppercase">Flexibilidad garantizada para eventos grandes, medianos o pequeños</span>
      </div>

    </section>
  );
};

export default TargetAudience;