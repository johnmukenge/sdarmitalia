import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar, MapPin, Clock, Users } from "lucide-react";
import Navbar from "../navbar/Navbar";
import apiClient from "../../services/apiClient";


// Import concluded conference gallery images
const aprile2026Gallery = [
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 1.jpeg", import.meta.url).href,
    caption: "Sii tu una benedizione: la gioia della comunione fraterna si riflette nei nostri volti."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 2.jpeg", import.meta.url).href,
    caption: "La presenza di Dio si manifesta dove due o tre sono riuniti nel Suo nome."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 3.jpeg", import.meta.url).href,
    caption: "Ogni sorriso è un dono che illumina il cuore del prossimo."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 4.jpeg", import.meta.url).href,
    caption: "La lode e il canto elevano lo spirito e uniscono la comunità."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 5.jpeg", import.meta.url).href,
    caption: "Insieme, come famiglia spirituale, cresciamo nella fede e nell’amore."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 6.jpeg", import.meta.url).href,
    caption: "La Parola condivisa accende nuove speranze e rafforza la nostra missione."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 7.jpeg", import.meta.url).href,
    caption: "La preghiera ci unisce e ci rende strumenti di pace."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 8.jpeg", import.meta.url).href,
    caption: "Ogni incontro è un’opportunità per testimoniare la grazia di Cristo."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 9.jpeg", import.meta.url).href,
    caption: "La benedizione si moltiplica quando viene condivisa con gioia."
  },
  {
    src: new URL("../../assets/events/aprile2026/sii tu una benedizione 10.jpeg", import.meta.url).href,
    caption: "Ringraziamo il Signore per ogni momento vissuto insieme nella Sua presenza."
  },
];


const getYear = (dateString) => {
  const d = new Date(dateString);
  return d.getFullYear();
};

const fallbackEvents = [
  {
    id: "evento-amministrazione-cristiana-aprile-2026",
    title: "Conferenza sull'Amministrazione Cristiana",
    shortDescription:
      "Sii tu una benedizione - Un fine settimana di crescita spirituale e comunione fraterna.",
    gallery: aprile2026Gallery,
    images: aprile2026Gallery.map((img) => img.src),
    description:
      "Un evento speciale dedicato all'amministrazione cristiana, con messaggi biblici, momenti di preghiera e condivisione fraterna.",
    date: "17 aprile 2026 - 19 aprile 2026",
    rawDate: "2026-04-17",
    year: 2026,
    time: "Venerdì ore 19:00 - Domenica ore 16:00",
    location: "Italia",
    organizer: "Campo Italiano",
    tags: ["conferenza", "amministrazione", "preghiera", "comunità"],
    highlights: [
      "Ospite: Tesoriere della GC - Pst. Guidini Wagner",
      "Workshop tematici sull'amministrazione Cristiana",
      "Momenti di musica sacra con Quartetto del Brasile e Portogallo",
      "Momenti di preghiera e comunione",
      "Programma specifico per le donne",
    ],
    status: "upcoming",
    featured: true,
  },
];

const Event = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlides, setCurrentSlides] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [availableYears, setAvailableYears] = useState([]);
  // Modal per lightbox
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalIndex, setModalIndex] = useState(0);

  // Carica eventi dall'API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getEvents();
        const eventiData = response.data?.eventi || [];
        
        // Mappa i dati del database con il formato del componente
        const mappedEvents = eventiData.map(evento => {
          const year = getYear(evento.date);
          // Supporto galleria: evento.gallery [{src, caption}] oppure fallback su images
          const gallery = evento.gallery && Array.isArray(evento.gallery) && evento.gallery.length > 0
            ? evento.gallery
            : (evento.images ? evento.images.map(src => ({ src, caption: "" })) : []);
          return {
            id: evento._id,
            title: evento.title,
            shortDescription: evento.shortDescription || "", // nuovo campo opzionale
            gallery,
            images: gallery.length > 0 ? gallery.map(img => img.src) : [],
            description: evento.description,
            date: new Date(evento.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) + 
                  (evento.endDate ? ' - ' + new Date(evento.endDate).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }) : ''),
            rawDate: evento.date,
            year,
            time: "Venerdì ore 19:00 - Domenica ore 16:00",
            location: evento.location,
            organizer: evento.organizer,
            tags: evento.tags || [],
            highlights: [
              "Ospite: Tesoriere della GC - Pst. Guidini Wagner",
              "Workshop tematici sull'amministrazione Cristiana",
              "Momenti di musica sacra con Quartetto del Brasile e Portogallo",
              "Momenti di preghiera e comunione",
              "Programma specifico per le donne"
            ],
            status: "upcoming",
            featured: evento.featured || false
          };
        });
        setEvents(mappedEvents);
        setCurrentSlides(mappedEvents.map(() => 0));
        // Calcola anni disponibili
        const years = Array.from(new Set(mappedEvents.map(ev => ev.year))).sort((a, b) => b - a);
        setAvailableYears(years);
      } catch (error) {
        console.error('Errore nel caricamento eventi:', error);
        setEvents(fallbackEvents);
        setCurrentSlides(fallbackEvents.map(() => 0));
        setAvailableYears([2026]);
        setSelectedYear(2026);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Track current slide for each event
  useEffect(() => {
    if (events.length > 0) {
      setCurrentSlides(events.map(() => 0));
    }
  }, [events]);

  // Optional: auto-slide for each event with multiple images
  useEffect(() => {
    const intervals = events.map((event, idx) =>
      event.images.length > 1
        ? setInterval(() => {
            setCurrentSlides((prev) => {
              const updated = [...prev];
              updated[idx] = (updated[idx] + 1) % event.images.length;
              return updated;
            });
          }, 4000)
        : null
    );
    return () => intervals.forEach((interval) => interval && clearInterval(interval));
  }, [events]);

  // Render
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="text-2xl text-blue-700 font-bold">Caricamento eventi...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pb-24">
      <Navbar />
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        {/* FILTRO ANNO */}
        <div className="mb-12 flex flex-col md:flex-row items-center gap-4 justify-between">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900">Eventi {selectedYear}</h2>
          <div className="flex items-center gap-2">
            <label htmlFor="year-select" className="text-lg font-semibold text-blue-700">Filtra per anno:</label>
            <select
              id="year-select"
              value={selectedYear}
              onChange={e => setSelectedYear(Number(e.target.value))}
              className="rounded-lg border border-blue-300 px-4 py-2 text-lg bg-white text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {availableYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        {/* EVENT LIST */}
        <div className="space-y-20">
          {events.filter(ev => ev.year === selectedYear).map((event, idx) => (
            <div key={event.id || idx} className="bg-white rounded-3xl shadow-xl overflow-hidden group">
              {/* Featured Badge */}
              {event.featured && (
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-center py-3 px-4">
                  <span className="font-bold text-lg uppercase tracking-wider flex items-center justify-center gap-2">
                    ⭐ Evento in Evidenza
                  </span>
                </div>
              )}
              <div className="flex flex-col lg:flex-row">
                {/* Image Gallery Section */}
                <div className="relative flex-shrink-0 w-full lg:w-1/2 overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100">
                  <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[500px] flex items-center justify-center cursor-pointer"
                    onClick={() => {
                      setModalImages(event.gallery || []);
                      setModalIndex(currentSlides[idx]);
                      setModalOpen(true);
                    }}
                  >
                    <img
                      src={event.images[currentSlides[idx]]}
                      alt={event.title}
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Image Navigation */}
                  {event.images.length > 1 && (
                    <>
                      <button
                        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-xl transition-all duration-200 z-10 hover:scale-110"
                        onClick={e => {
                          e.stopPropagation();
                          setCurrentSlides((prev) => {
                            const updated = [...prev];
                            updated[idx] = (updated[idx] - 1 + event.images.length) % event.images.length;
                            return updated;
                          });
                        }}
                        aria-label="Immagine precedente"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-xl transition-all duration-200 z-10 hover:scale-110"
                        onClick={e => {
                          e.stopPropagation();
                          setCurrentSlides((prev) => {
                            const updated = [...prev];
                            updated[idx] = (updated[idx] + 1) % event.images.length;
                            return updated;
                          });
                        }}
                        aria-label="Prossima immagine"
                      >
                        <ChevronRight size={24} />
                      </button>
                      {/* Dots indicator */}
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                        {event.images.map((_, i) => (
                          <button
                            key={i}
                            onClick={e => {
                              e.stopPropagation();
                              setCurrentSlides((prev) => {
                                const updated = [...prev];
                                updated[idx] = i;
                                return updated;
                              });
                            }}
                            className={`h-3 rounded-full transition-all duration-300 ${
                              currentSlides[idx] === i
                                ? "bg-white w-10 shadow-lg"
                                : "bg-white/60 hover:bg-white/80 w-3"
                            }`}
                            aria-label={`Vai all'immagine ${i + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                  {/* Status Badge */}
                  {event.status === "upcoming" && (
                    <div className="absolute top-6 left-6 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
                      Prossimamente
                    </div>
                  )}
                </div>
                {/* Content Section */}
                <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col">
                  {/* Short Description accanto alla galleria */}
                  {event.shortDescription && (
                    <div className="mb-4">
                      <p className="text-blue-700 text-lg font-semibold italic">{event.shortDescription}</p>
                    </div>
                  )}
                  <div className="flex-grow">
                          {/* MODAL LIGHTBOX GALLERIA */}
                          {modalOpen && modalImages.length > 0 && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={() => setModalOpen(false)}>
                              <div className="relative max-w-3xl w-full mx-4 bg-white rounded-2xl shadow-2xl flex flex-col items-center">
                                <button className="absolute top-4 right-4 text-gray-700 hover:text-red-600 text-3xl font-bold" onClick={e => { e.stopPropagation(); setModalOpen(false); }}>&times;</button>
                                <div className="flex items-center justify-center w-full h-[60vh]">
                                  <button
                                    className="p-2 text-gray-700 hover:text-blue-700 text-2xl"
                                    onClick={e => { e.stopPropagation(); setModalIndex((modalIndex - 1 + modalImages.length) % modalImages.length); }}
                                    aria-label="Precedente"
                                  >
                                    <ChevronLeft size={32} />
                                  </button>
                                  <img
                                    src={modalImages[modalIndex].src}
                                    alt={modalImages[modalIndex].caption || ""}
                                    className="max-h-[55vh] max-w-full object-contain rounded-xl shadow-lg mx-4"
                                    onClick={e => e.stopPropagation()}
                                  />
                                  <button
                                    className="p-2 text-gray-700 hover:text-blue-700 text-2xl"
                                    onClick={e => { e.stopPropagation(); setModalIndex((modalIndex + 1) % modalImages.length); }}
                                    aria-label="Successivo"
                                  >
                                    <ChevronRight size={32} />
                                  </button>
                                </div>
                                {modalImages[modalIndex].caption && (
                                  <div className="p-4 text-center text-gray-700 text-lg italic">
                                    {modalImages[modalIndex].caption}
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                    {/* Event Info Header */}
                    <div className="mb-6">
                      <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                        {event.title}
                      </h2>
                      {event.subtitle && (
                        <p className="text-xl text-blue-600 font-semibold italic">
                          {event.subtitle}
                        </p>
                      )}
                    </div>
                    {/* Event Details Grid */}
                    <div className="grid grid-cols-1 gap-4 mb-6 bg-blue-50 rounded-xl p-6 border border-blue-100">
                      <div className="flex items-start gap-3">
                        <Calendar className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                        <div>
                          <p className="font-semibold text-gray-900">Data</p>
                          <p className="text-gray-700">{event.date}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                        <div>
                          <p className="font-semibold text-gray-900">Orario</p>
                          <p className="text-gray-700">{event.time}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                        <div>
                          <p className="font-semibold text-gray-900">Luogo</p>
                          <p className="text-gray-700">{event.location}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Users className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                        <div>
                          <p className="font-semibold text-gray-900">Organizzatore</p>
                          <p className="text-gray-700">{event.organizer}</p>
                        </div>
                      </div>
                    </div>
                    {/* Description */}
                    <div className="mb-6">
                      <p className="text-gray-700 text-lg leading-relaxed mb-4">
                        {event.description}
                      </p>
                      {event.longDescription && (
                        <p className="text-gray-600 leading-relaxed">
                          {event.longDescription}
                        </p>
                      )}
                    </div>
                    {/* Highlights */}
                    {event.highlights && event.highlights.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          Punti Salienti
                        </h3>
                        <ul className="space-y-2">
                          {event.highlights.map((highlight, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-blue-600 font-bold mt-1">✓</span>
                              <span className="text-gray-700">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {event.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-block bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold border border-blue-300 hover:border-blue-500 transition-all duration-200 hover:shadow-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                    <a
                      href="/contact"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      Iscriviti Ora
                      <ChevronRight size={20} />
                    </a>
                    <a
                      href={`/eventi/${event.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-blue-700 font-bold py-4 px-6 rounded-xl transition-all duration-200 border-2 border-blue-600 hover:border-blue-700"
                    >
                      Scopri di più
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Non Perdere i Prossimi Eventi!
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Resta aggiornato sugli eventi della nostra comunità e unisciti a noi
            per momenti indimenticabili di fede, amicizia e crescita spirituale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-blue-50 text-blue-700 font-bold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contattaci
              <ChevronRight size={20} />
            </a>
            <a
              href="/newsletter"
              className="inline-flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl border-2 border-white/30"
            >
              Iscriviti alla Newsletter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Event;
