import React from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin } from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="w-full bg-[#050505] text-white py-24 px-4 md:px-8 font-sans border-t border-white/5 relative overflow-hidden">
      
      {/* Elemento decorativo de fondo */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
        
        {/* --- CABECERA --- */}
        <div className="max-w-3xl mb-16 space-y-6">
          <p className="text-yellow-500 font-bold tracking-widest text-xs uppercase">
            Contacto Directo
          </p>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Hablemos de tu <br />
            <span className="font-serif italic text-gray-400">próximo evento</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            ¿Tienes dudas o quieres cotizar directamente? Estamos disponibles para responder todas tus consultas sobre logística, menús y disponibilidad.
          </p>
        </div>

        {/* --- TARJETAS DE CONTACTO (GRID) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-16">
          
          {/* Card: Email */}
          <div className="bg-[#101010] p-8 rounded-3xl border border-white/5 hover:border-yellow-500/30 transition-all group flex flex-col items-center gap-4 hover:-translate-y-1 duration-300">
            <div className="w-16 h-16 rounded-full bg-[#161616] flex items-center justify-center group-hover:bg-yellow-500 text-gray-300 group-hover:text-black transition-colors">
              <Mail size={28} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Escríbenos</p>
              <a href="mailto:contacto@experienciafoodtruck.cl" className="text-lg font-medium hover:text-yellow-500 transition-colors">
                contacto@foodtruck.cl
              </a>
            </div>
          </div>

          {/* Card: Teléfono */}
          <div className="bg-[#101010] p-8 rounded-3xl border border-white/5 hover:border-yellow-500/30 transition-all group flex flex-col items-center gap-4 hover:-translate-y-1 duration-300">
            <div className="w-16 h-16 rounded-full bg-[#161616] flex items-center justify-center group-hover:bg-yellow-500 text-gray-300 group-hover:text-black transition-colors">
              <Phone size={28} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Llámanos / WhatsApp</p>
              <a href="https://wa.me/56912345678" className="text-lg font-medium hover:text-yellow-500 transition-colors">
                +56 9 1234 5678
              </a>
            </div>
          </div>

          {/* Card: Ubicación */}
          <div className="bg-[#101010] p-8 rounded-3xl border border-white/5 hover:border-yellow-500/30 transition-all group flex flex-col items-center gap-4 hover:-translate-y-1 duration-300">
            <div className="w-16 h-16 rounded-full bg-[#161616] flex items-center justify-center group-hover:bg-yellow-500 text-gray-300 group-hover:text-black transition-colors">
              <MapPin size={28} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Cobertura</p>
              <p className="text-lg font-medium">
                Todo Santiago & Regiones
              </p>
            </div>
          </div>

        </div>

        {/* --- REDES SOCIALES --- */}
        <div className="flex flex-col items-center gap-6 pt-10 border-t border-white/5 w-full max-w-2xl">
           <p className="text-sm text-gray-500 uppercase tracking-widest">Síguenos en redes</p>
           <div className="flex gap-6">
             <a href="#" className="p-4 bg-[#161616] border border-white/10 rounded-full hover:bg-white hover:text-black hover:border-white transition-all transform hover:scale-110">
               <Instagram size={24} />
             </a>
             <a href="#" className="p-4 bg-[#161616] border border-white/10 rounded-full hover:bg-white hover:text-black hover:border-white transition-all transform hover:scale-110">
               <Linkedin size={24} />
             </a>
           </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;