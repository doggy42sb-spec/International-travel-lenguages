'use client';

import React, { useState } from 'react';
import { Globe, GraduationCap, Users, Star, ArrowRight, Search, Building2, Award } from 'lucide-react';
import Image from 'next/image';

export default function DestinationsSection() {
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const destinations = [
    {
      id: 'berkeley',
      city: 'Berkeley',
      country: 'Estados Unidos',
      flag: '🇺🇸',
      image: '/kaplan-destination-country-usa-2.jpg',
      description: 'Vive una experiencia universitaria en el área de la Bahía de San Francisco.',
      language: 'Inglés',
      guide: 'positively_languages_school_usa-berkeley.pdf',
    },
    {
      id: 'boston',
      city: 'Boston',
      country: 'Estados Unidos',
      flag: '🇺🇸',
      image: '/kaplan-destination-country-boston.jpg',
      description: 'Estudia en una ciudad reconocida por su ambiente académico e historia.',
      language: 'Inglés',
      guide: 'positively_languages_school_usa-boston.pdf',
    },
    {
      id: 'chicago',
      city: 'Chicago',
      country: 'Estados Unidos',
      flag: '🇺🇸',
      image: '/kaplan-destination-country-usa-2.jpg',
      description: 'Descubre una ciudad cosmopolita junto al lago Michigan.',
      language: 'Inglés',
      guide: 'positively_languages_school_usa-chicago.pdf',
    },
    {
      id: 'los-angeles',
      city: 'Los Angeles',
      country: 'Estados Unidos',
      flag: '🇺🇸',
      image: '/kaplan-destination-country-losangeles.jpg',
      description: 'Combina el aprendizaje del inglés con la energía y el clima del sur de California.',
      language: 'Inglés',
      guide: 'positively_languages_school_usa-la-westwood.pdf',
    },
    {
      id: 'new-york',
      city: 'New York',
      country: 'Estados Unidos',
      flag: '🇺🇸',
      image: '/kaplan-destination-country-new-york.jpg',
      description: 'Estudia en Manhattan, cerca de Central Park y de los principales atractivos de la ciudad.',
      language: 'Inglés',
      guide: 'positively_languages_school_usa-ny-central-park.pdf',
      guide30: 'positively_languages_school_usa-ny-central-park30.pdf',
    },
    {
      id: 'santa-barbara',
      city: 'Santa Barbara',
      country: 'Estados Unidos',
      flag: '🇺🇸',
      image: '/kaplan-destination-country-usa-2.jpg',
      description: 'Aprende inglés en una ciudad costera de California.',
      language: 'Inglés',
      guide: 'positively_languages_school_usa-santa-barbara.pdf',
    },
    {
      id: 'bath',
      city: 'Bath',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-uk-2.jpg',
      description: 'Una ciudad histórica inglesa para vivir una experiencia de inmersión en inglés.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-bath.pdf',
    },
    {
      id: 'bournemouth',
      city: 'Bournemouth',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-uk-2.jpg',
      description: 'Combina el inglés con la vida costera en el sur de Inglaterra.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-bournemouth.pdf',
      guide30: 'positively_languages_school_uk-bournemouth30.pdf',
    },
    {
      id: 'cambridge',
      city: 'Cambridge',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-uk-2.jpg',
      description: 'Estudia inglés en una ciudad universitaria llena de historia.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-cambridge.pdf',
    },
    {
      id: 'edinburgh',
      city: 'Edinburgh',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-uk-2.jpg',
      description: 'Descubre la capital escocesa mientras estudias inglés.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-edinburgh.pdf',
    },
    {
      id: 'liverpool',
      city: 'Liverpool',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-uk-2.jpg',
      description: 'Una ciudad portuaria vibrante para practicar inglés en el día a día.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-liverpool.pdf',
      guide30: 'positively_languages_school_uk-liverpool30.pdf',
    },
    {
      id: 'london',
      city: 'London',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-london.jpg',
      description: 'Aprende inglés en una capital internacional llena de historia y cultura.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-london.pdf',
      guide30: 'positively_languages_school_uk-london30.pdf',
      featured: true,
    },
    {
      id: 'manchester',
      city: 'Manchester',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-manchester.jpg',
      description: 'Estudia inglés en una ciudad reconocida por su música, cultura y deporte.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-manchester.pdf',
    },
    {
      id: 'oxford',
      city: 'Oxford',
      country: 'Reino Unido',
      flag: '🇬🇧',
      image: '/kaplan-destination-country-oxford.jpg',
      description: 'Una ciudad universitaria histórica para aprender inglés.',
      language: 'Inglés',
      guide: 'positively_languages_school_uk-oxford.pdf',
    },
    {
      id: 'toronto',
      city: 'Toronto',
      country: 'Canadá',
      flag: '🇨🇦',
      image: '/kaplan-destination-country-toronto.jpg',
      description: 'Explora una ciudad multicultural mientras estudias inglés.',
      language: 'Inglés',
      guide: 'positively_languages_school_canada-toronto.pdf',
      guide30: 'positively_languages_school_canada-toronto30.pdf',
    },
    {
      id: 'vancouver',
      city: 'Vancouver',
      country: 'Canadá',
      flag: '🇨🇦',
      image: '/kaplan-destination-country-vancouver.jpg',
      description: 'Estudia inglés entre la ciudad, las montañas y el océano.',
      language: 'Inglés',
      guide: 'positively_languages_school_canada-vancouver.pdf',
    },
    {
      id: 'malta',
      city: 'Malta',
      country: 'Malta',
      flag: '🇲🇹',
      image: '/banner-kaplan-valle-web.webp',
      description: 'Aprende inglés en un destino mediterráneo.',
      language: 'Inglés',
      guide: 'positively_languages_school_malta.pdf',
      guide30: 'positively_languages_school_malta30.pdf',
    },
    {
      id: 'berlin',
      city: 'Berlin',
      country: 'Alemania',
      flag: '🇩🇪',
      image: '/kaplan-destination-country-berlin.jpg',
      description: 'Estudia alemán en una ciudad reconocida por su historia y cultura.',
      language: 'Alemán',
      guide: 'ALPADIA-Berlin_CentreGuide.pdf',
    },
    {
      id: 'freiburg',
      city: 'Freiburg',
      country: 'Alemania',
      flag: '🇩🇪',
      image: '/kaplan-destination-country-alemania.webp',
      description: 'Descubre una ciudad universitaria en el suroeste de Alemania.',
      language: 'Alemán',
      guide: 'ALPADIA-Freiburg_CentreGuide.pdf',
    },
    {
      id: 'lyon',
      city: 'Lyon',
      country: 'Francia',
      flag: '🇫🇷',
      image: '/kaplan-destination-country-francia.webp',
      description: 'Aprende francés en una ciudad reconocida por su historia y gastronomía.',
      language: 'Francés',
      guide: 'ALPADIA-Lyon_CentreGuide.pdf',
    },
    {
      id: 'nice',
      city: 'Nice',
      country: 'Francia',
      flag: '🇫🇷',
      image: '/kaplan-destination-country-francia.webp',
      description: 'Estudia francés junto al Mediterráneo, en la Riviera Francesa.',
      language: 'Francés',
      guide: 'ALPADIA-Nice_CentreGuide.pdf',
    },
    {
      id: 'montreux',
      city: 'Montreux',
      country: 'Suiza',
      flag: '🇨🇭',
      image: '/kaplan-english-school-in-Switzerland.jpg',
      description: 'Vive una experiencia de idiomas a orillas del lago Lemán.',
      language: 'Francés',
      guide: 'ALPADIA-Montreux_CentreGuide.pdf',
    }
  ];

  const countries = [
    { code: 'all', name: 'Todos los Destinos', flag: '🌍' },
    { code: 'Estados Unidos', name: 'Estados Unidos', flag: '🇺🇸' },
    { code: 'Reino Unido', name: 'Reino Unido', flag: '🇬🇧' },
    { code: 'Canadá', name: 'Canadá', flag: '🇨🇦' },
    { code: 'Malta', name: 'Malta', flag: '🇲🇹' },
    { code: 'Francia', name: 'Francia', flag: '🇫🇷' },
    { code: 'Alemania', name: 'Alemania', flag: '🇩🇪' },
    { code: 'Suiza', name: 'Suiza', flag: '🇨🇭' },
  ];

  const filteredDestinations = destinations.filter(dest => {
    const matchesCountry = selectedCountry === 'all' || dest.country === selectedCountry;
    const matchesSearch = dest.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.language.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCountry && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Consistente con tu slider */}
      <header className="relative overflow-hidden bg-brand-blue px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20px 20px, white 2px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div id='destinos' className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Globe className="w-12 h-12 sm:w-16 sm:h-16 mr-3 sm:mr-4" />
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
                Explora nuestros destinos
              </h1>
            </div>
            <p className="mx-auto mb-4 max-w-3xl text-lg text-white/90 sm:text-xl md:text-2xl">
              Aprende inglés, francés o alemán en destinos increíbles alrededor del mundo
            </p>
            <p className="mx-auto max-w-3xl text-sm text-white/85 sm:text-base md:text-lg">
              Ciudades vibrantes, pueblos costeros o campus universitarios. Elige tu experiencia ideal.
            </p>
          </div>
        </div>
      </header>

      {/* Stats Section - CON TUS ICONOS MEJORADOS */}
      <section className="border-b-4 border-brand-teal bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {/* Destinos */}
            <div className="text-center group">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/15 transition-all duration-300 group-hover:bg-brand-teal sm:h-20 sm:w-20">
                <Building2 className="h-8 w-8 text-brand-blue transition-colors duration-300 group-hover:text-brand-blue sm:h-10 sm:w-10" />
              </div>
              <div className="mb-2 text-3xl font-bold text-brand-blue sm:text-4xl">{destinations.length}</div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">Destinos</div>
              <div className="text-xs text-gray-500 mt-1">Con guía disponible</div>
            </div>

            {/* Países */}
            <div className="text-center group">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/15 transition-all duration-300 group-hover:bg-brand-teal sm:h-20 sm:w-20">
                <Globe className="h-8 w-8 text-brand-blue transition-colors duration-300 group-hover:text-brand-blue sm:h-10 sm:w-10" />
              </div>
              <div className="mb-2 text-3xl font-bold text-brand-blue sm:text-4xl">{countries.length - 1}</div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">Países</div>
              <div className="text-xs text-gray-500 mt-1">2 continentes</div>
            </div>

            {/* Experiencia */}
            <div className="text-center group">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/15 transition-all duration-300 group-hover:bg-brand-teal sm:h-20 sm:w-20">
                <Award className="h-8 w-8 text-brand-blue transition-colors duration-300 group-hover:text-brand-blue sm:h-10 sm:w-10" />
              </div>
              <div className="mb-2 text-3xl font-bold text-brand-blue sm:text-4xl">3</div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">Idiomas</div>
              <div className="text-xs text-gray-500 mt-1">Inglés, francés y alemán</div>
            </div>

            {/* Estudiantes */}
            <div className="text-center group">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/15 transition-all duration-300 group-hover:bg-brand-teal sm:h-20 sm:w-20">
                <Users className="h-8 w-8 text-brand-blue transition-colors duration-300 group-hover:text-brand-blue sm:h-10 sm:w-10" />
              </div>
              <div className="mb-2 text-3xl font-bold text-brand-blue sm:text-4xl">{destinations.length}</div>
              <div className="text-sm sm:text-base text-gray-600 font-medium">Guías</div>
              <div className="text-xs text-gray-500 mt-1">Para consultar en PDF</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-background px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar ciudad o país..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 shadow-sm outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal"
              />
            </div>

            {/* Country Filter */}
            <div className="flex gap-2 flex-wrap w-full lg:w-auto">
              {countries.map(country => (
                <button
                  key={country.code}
                  onClick={() => setSelectedCountry(country.code)}
                  className={`px-3 sm:px-4 py-2 rounded-full font-medium transition-all text-sm sm:text-base ${selectedCountry === country.code
                      ? 'scale-105 transform bg-brand-blue text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
                    }`}
                >
                  <span className="mr-1">{country.flag}</span>
                  <span className="hidden sm:inline">{country.name}</span>
                  <span className="sm:hidden">{country.code === 'all' ? 'Todos' : country.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-sm text-gray-600">
            Mostrando <span className="font-bold text-brand-blue">{filteredDestinations.length}</span> destino{filteredDestinations.length !== 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-200">
                  <Image
                    src={dest.image}
                    alt={`Estudiar en ${dest.city}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Featured badge */}
                  {dest.featured && (
                    <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-brand-blue px-3 py-1 text-xs font-bold text-white shadow-lg">
                      <Star className="w-3 h-3 fill-current" />
                      Popular
                    </div>
                  )}

                  {/* Country flag badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-700 flex items-center gap-1 shadow-lg">
                    <span>{dest.flag}</span>
                    <span>{dest.country}</span>
                  </div>

                  {/* Gradient overlay with city name */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                    <h3 className="text-2xl font-bold text-white">{dest.city}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <p className="text-gray-600 mb-4 text-sm sm:text-base">{dest.description}</p>

                  <div className="mb-4 flex items-center gap-2 border-t pt-4">
                    <GraduationCap className="h-5 w-5 text-brand-teal" />
                    <span className="font-semibold text-gray-700">Idioma: {dest.language}</span>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={`/pdfs/${encodeURIComponent(dest.guide)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-full items-center justify-center gap-2 rounded-lg bg-brand-teal py-3 font-bold text-brand-blue shadow-lg transition-all hover:brightness-95"
                    >
                      Ver guía de {dest.city}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    {dest.guide30 && (
                      <a
                        href={`/pdfs/${encodeURIComponent(dest.guide30)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-lg border border-brand-blue/20 py-2 text-center text-sm font-semibold text-brand-blue transition-colors hover:bg-brand-blue/5"
                      >
                        Ver guía del programa 30+
                      </a>
                    )}
                    <a
                      href={`https://wa.me/573118572469?text=${encodeURIComponent(`Hola, me interesa estudiar ${dest.language} en ${dest.city}. ¿Podrían enviarme más información?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block py-2 text-center text-sm font-semibold text-brand-blue underline underline-offset-2"
                    >
                      Consultar con un asesor
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-blue px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            ¿Listo para tu aventura de aprendizaje?
          </h2>
          <p className="mb-8 text-lg text-white/90 sm:text-xl">
            Solicita tu asesoría personalizada GRATIS y encuentra el destino perfecto para ti
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/573118572469?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20asesor%C3%ADa%20gratuita%20para%20estudiar%20en%20el%20extranjero%20%F0%9F%8C%8D"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex transform items-center justify-center rounded-full bg-brand-teal px-8 py-4 font-bold text-brand-blue shadow-xl transition-all hover:scale-105 hover:brightness-95"
            >
              Solicitar Asesoría Gratis
            </a>
            <a
              href="https://wa.me/573118572469?text=Hola%2C%20me%20gustar%C3%ADa%20conocer%20m%C3%A1s%20sobre%20los%20destinos%20disponibles%20para%20estudiar%20idiomas%20%E2%9C%88%EF%B8%8F"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent px-8 py-4 font-bold text-white transition-all hover:border-brand-teal hover:bg-brand-teal hover:text-brand-blue"
            >
              Ver Todos los Destinos
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}