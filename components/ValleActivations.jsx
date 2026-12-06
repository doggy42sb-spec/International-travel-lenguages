// /components/ValleActivations.jsx
'use client';
import Image from 'next/image';
import { MapPin, Download } from 'lucide-react';

const ValleActivations = () => {
  const handleDownload = () => {
    // Crear un enlace temporal para descargar el PDF
    const link = document.createElement('a');
    link.href = '/kaplan-adult-courses-2026-latam.pdf'; // Asegúrate de que el PDF esté en la carpeta /public
    link.download = 'Activaciones-Valle-International-Travel-Languages.pdf'; // Nombre del archivo al descargar
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id='valle' className="py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden md:flex">
          <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-center text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-800 mb-3 inline-flex items-center justify-center md:justify-start">
              <MapPin className="mr-3 text-brand-teal" size={30} />
              Exclusivo Valle del Cauca
            </h2>
            <p className="text-gray-600 mb-6">
              Descubre activaciones y beneficios únicos para estudiantes de nuestra región. ¡Prepárate para tu aventura global desde casa!
            </p>
            <button 
              onClick={handleDownload}
              className="inline-flex self-center items-center gap-2 rounded-full bg-brand-teal px-8 py-3 font-bold text-brand-blue transition-transform hover:scale-105 hover:brightness-95 md:self-start"
            >
              <Download size={20} />
              Ver más
            </button>

            {/* Gato caminando animado (visible en mobile y desktop) */}
            <div className="flex flex-1 items-center mx-4 md:mx-8 mt-6">
              <div className="relative w-full h-20 md:h-12 overflow-x-hidden">
                <img
                  src="/gatas-walking.gif" // GIF en la carpeta /public
                  alt="Gato caminando"
                  className="absolute left-0 top-0 h-20 md:h-12 animate-gato"
                />
              </div>
            </div>
          </div>
          <div className="md:w-1/2 relative flex items-center justify-center p-8">
            {/* Imagen de fondo */}
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-80"
              style={{ backgroundImage: "url('/bg-cali-kaplan.png')" }}
            ></div>
            {/* Logo sobre el fondo */}
            <div className="relative z-10 h-[70px] w-[70px] overflow-hidden">
              <Image
                src="/Logo ITL.png"
                alt="Logo ITL"
                width={188}
                height={188}
                className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValleActivations;