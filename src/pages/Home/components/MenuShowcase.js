import  { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const MenuShowcase = () => {
  const scrollContainerRef = useRef(null);

  // Datos basados en el documento "Concepto de Negocio" 
  const menuCategories = [
    {
      id: 1,
      title: "Churros",
      description: "El final perfecto. Desde churros crujientes hasta frutas confitadas para los más golosos.",
      image: "/Churros.jpg",
      items: "Churros & Otros" // [cite: 27, 33]
    },
    {
      id: 2,
      title: "Hamburguesas",
      description: "Hamburguesas artesanales con variedad de quesos y salsas de la casa. Sabor potente y rápido.",
      image: "hamburguesa.jpg",
      items: "Hamburguesas Premium" // [cite: 29]
    },
    {
      id: 3,
      title: "Estación de Pizzas",
      description: "Pizzas a la piedra o masa madre, horneadas al momento para mantener el crocante perfecto.",
      image: "pizza.jpg",
      items: "Pizzas Variadas" // [cite: 30]
    },
    {
      id: 4,
      title: "Rincón Mexicano",
      description: "Sazón latina con fajitas y tacos. Opción ideal para comer de pie y seguir disfrutando el evento.",
      image: "tacos.jpg",
      items: "Fajitas y Tacos" // [cite: 31]
    },
    {
      id: 5,
      title: "Clásicos al Paso",
      description: "Los infaltables de cualquier evento. Completos, ases e italianos con ingredientes frescos.",
      image: "Clasico.jpg",
      items: "Completos / Hot Dogs" // [cite: 28]
    },
      {
      id: 6,
      title: "Bar & Refrescos",
      description: "Hidratación completa. Barra de líquidos, bebidas gaseosas.",
      image: "bar.jpg",
      items: "Bebidas " // [cite: 34, 35]
    },
    {
      id: 7,
      title: "Candy Bar",
      description: "Estaciones de Candy Bar con múltiples opciones de dulces variados.",
      image: "candybar.jpg",
      items: "Candy Bar" // [cite: 34, 35]
    }
  ];

  // Función para manejar el scroll horizontal
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340; // Ancho de tarjeta + gap
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="w-full bg-[#0a0a0a] py-24 px-4 md:px-8 font-sans text-white overflow-hidden">
      
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto mb-16 relative">
        <p className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wider text-center md:text-left">
          Catálogo Visual
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-center md:text-left leading-tight">
          Variedad que se <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
            adapta a tu evento
          </span>
        </h2>
        
        {/* Controles de navegación (Desktop: arriba derecha / Mobile: ocultos) */}
        <div className="hidden md:flex absolute right-0 bottom-0 gap-4">
          <button 
            onClick={() => scroll('left')}
            className="p-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
          >
            <ArrowRight size={24} />
          </button>
        </div>
      </div>

      {/* CAROUSEL CONTAINER */}
      {/* 'scrollbar-hide' requiere plugin o css custom, aquí uso estilo inline para ocultar scrollbar nativo */}
      <div 
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-12 px-4 md:px-0 no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {menuCategories.map((cat) => (
          <div 
            key={cat.id} 
            className="flex-shrink-0 w-[85vw] md:w-[320px] lg:w-[380px] snap-start group cursor-pointer"
          >
            {/* IMAGEN CARD */}
            <div className="relative h-[450px] md:h-[500px] w-full mb-6 overflow-hidden rounded-[2rem]">
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay sutil al hover */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>

              {/* Tag flotante */}
              <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                {cat.items}
              </div>
            </div>

            {/* TEXTO INFERIOR */}
            <div className="pr-4 space-y-2">
              <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                {cat.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                {cat.description}
              </p>
            </div>
          </div>
        ))}
        
        {/* Espaciador final para facilitar el scroll en móviles */}
        <div className="w-4 flex-shrink-0" />
      </div>

      {/* Controles Mobile (aparecen abajo solo en pantallas chicas) */}
      <div className="flex md:hidden justify-center gap-4 mt-4">
          <button 
            onClick={() => scroll('left')}
            className="p-3 rounded-full border border-white/20 active:bg-white/10"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-3 rounded-full border border-white/20 active:bg-white/10"
          >
            <ArrowRight size={20} />
          </button>
      </div>

    </section>
  );
};

export default MenuShowcase;