import { 
  Phone, 
  FileWarning, 
  Zap, 
  X,
} from 'lucide-react';

const ComparisonSection = () => {
  return (
    <div className="w-full bg-[#0a0a0a] h-screen text-white py-24 px-4 md:px-8 font-sans bg-cover  ">
      
      {/* HEADER SECTION */}
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
        <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Comparativa</p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
          No más <span className="text-yellow-500">proveedores dispersos</span>
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Elimina la gestión fragmentada. Pasa de coordinar 10 carros y revisar 20 permisos a tener un solo partner estratégico.
        </p>
      </div>

      {/* CARDS CONTAINER */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* --- CARD IZQUIERDA: EL PROBLEMA (Gestión Tradicional) --- */}
        <div className="bg-[#161616] rounded-3xl p-8 md:p-12 border border-white/5 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold mb-2">Gestión Tradicional</h3>
            <p className="text-gray-400 mb-8 text-sm leading-relaxed">
              Malabarismo con proveedores, correos perdidos, riesgos de permisos vencidos y múltiples facturas. Demasiado tiempo, poco control.
            </p>

            {/* DIAGRAMA DE FLUJO "CAÓTICO" */}
            <div className="space-y-4 relative">
              {/* Línea conectora vertical sutil */}
              <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-white/10 -z-0"></div>

              {/* Paso 1 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 z-10">
                  <Phone size={20} className="text-gray-500" />
                </div>
                <div className="flex-1 bg-white/5 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                  <span className="text-sm text-gray-400">Llamar Foodtruck 1</span>
                  <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-500">Cotizando...</span>
                </div>
              </div>

              {/* Paso 2 */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 z-10">
                  <Phone size={20} className="text-gray-500" />
                </div>
                <div className="flex-1 bg-white/5 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                  <span className="text-sm text-gray-400">Llamar Foodtruck 2</span>
                  <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-500">Sin respuesta</span>
                </div>
              </div>

              {/* Paso 3 (El problema) */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 z-10">
                  <FileWarning size={20} className="text-red-500" />
                </div>
                <div className="flex-1 bg-red-900/10 p-3 rounded-lg border border-red-500/20 flex justify-between items-center">
                  <span className="text-sm text-red-200">Revisión SEREMI</span>
                  <span className="text-xs bg-red-500/20 px-2 py-1 rounded text-red-400 flex items-center gap-1">
                    <X size={10} /> Rechazado
                  </span>
                </div>
              </div>

               {/* Paso 4 */}
               <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 z-10">
                  <Zap size={20} className="text-gray-500" />
                </div>
                <div className="flex-1 bg-white/5 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                  <span className="text-sm text-gray-400">Coordinar Generador</span>
                  <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-500">Pendiente</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* --- CARD DERECHA: LA SOLUCIÓN (Experiencia FoodTruck) --- */}
        <div className="bg-[#161616] rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden group hover:border-white/20 transition-all duration-500">
          
          {/* Fondo Radial sutil para destacar */}
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/90 to-transparent opacity-99"></div>

          <div className="relative z-10 h-full flex flex-col">
            <h3 className="text-2xl font-semibold mb-2">Con Experiencia FoodTruck</h3>
            <p className="text-gray-100 mb-12 text-sm leading-relaxed">
              Centralizamos todo en un solo hub. Documentación técnica al día, logística coordinada y gastronomía variada. Todo listo para operar.
            </p>

            {/* DIAGRAMA DE "HUB" CENTRALIZADO */}
            <div className="flex-1 flex items-center justify-center relative min-h-[300px] bg-cover rounded-xl"   style={{
          backgroundImage: "url('/carro.jpg')",
          // Fix para móviles antiguos para asegurar que el fondo cubra todo
          backgroundAttachment: "scroll",
        }}>
              
        

       
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ComparisonSection;