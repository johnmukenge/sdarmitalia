import { useMemo, useState } from "react";
import "../../styles/biblioteca.css";

const categorieSidebar = [
  {
    label: "Lezionari della scuola del sabato",
    key: "lezionari",
    description: "Tutti i lezionari disponibili, ordinati per anno.",
  },
  {
    label: "Settimana di preghiera",
    key: "settimana-preghiera",
    description: "Materiali speciali per la settimana di preghiera.",
  },
  {
    label: "Devozionale",
    key: "devozionale",
    description: "Pubblicazioni devozionali e di edificazione spirituale.",
  },
  {
    label: "Altri",
    key: "altri",
    description: "Studi biblici, storia e documenti tematici.",
  },
];

const pubblicazioni = {
  lezionari: [
  {
    nome: "Lezionario 1/2026",
    file: "/documents/Lezionario-1-2026.pdf",
    anno: 2026,
    cover: "/src/assets/sabbathLesson12026.png",
  },
  {
    nome: "Lezionario 2/2026",
    file: "/documents/Lezionario-2-2026.pdf",
    anno: 2026,
    cover: "/src/assets/sabbathLesson22026.png",
  },
  {
    nome: "Lezionario 3/2026",
    file: "/documents/Lezionario-3-2026.pdf",
    anno: 2026,
    cover: "/src/assets/sabbathLesson32026.png",
  },
  {
    nome: "Lezionario 3/2025",
    file: "/documents/Lezionario-3-2025.pdf",
    anno: 2025,
    cover: "/src/assets/sabbathLesson22025.jpg",
  },
  {
    nome: "Lezionario 1/2025",
    file: "/documents/Lezionario1-2025.pdf",
    anno: 2025,
    cover: "/src/assets/sabbathLesson12025.jpg",
  },
  {
    nome: "Lezionario 2/2025",
    file: "/documents/Lezionario2-2025.pdf",
    anno: 2025,
    cover: "/src/assets/sabbathLesson22025.jpg",
  },
  {
    nome: "Lezionario 4/2024",
    file: "/documents/Lezionario2024_4_it.pdf",
    anno: 2024,
    cover: "/src/assets/sabbathLesson42024.png",
  },
  ],
  "settimana-preghiera": [
    {
      nome: "La Chiesa prima della crisi finale (Adulti)",
      file: "/documents/Sett Pregh 2026.pdf",
      anno: 2026,
      tipo: "Settimana di preghiera - Adulti",
      cover: "/src/assets/sett-Preg2026.png",
    },
    {
      nome: "Preparati per vincere (Bambini)",
      file: "/documents/Settimana di preghiera per i bambini 2026 - ONLINE.pdf",
      anno: 2026,
      tipo: "Settimana di preghiera - Bambini",
      cover: "/src/assets/sett-Preg-bambini2026.png",
    },
    {
      nome: "Sett. Pregh. Speciale 2025",
      file: "/documents/Sett. Pregh. Speciale 2025.pdf",
      anno: 2025,
      tipo: "Settimana di preghiera",
      cover: "/src/assets/sabbathLesson12026.png",
    },
  ],
  devozionale: [
    {
      nome: "Devozionale 2023",
      file: "/documents/Devozionale 2023 .pdf",
      anno: 2023,
      tipo: "Devozionale",
      cover: "/src/assets/Devozionale2023.jpg",
    },
    {
      nome: "Doni per il popolo di Dio",
      file: "/documents/Doni per il popolo di Dio.pdf",
      anno: 2023,
      tipo: "Devozionale",
      cover: "/src/assets/DoniPerIlPopoloDiDio.jpg",
    },
  ],
  altri: [
    {
      nome: "Movimento di Riforma - Origine",
      file: "/documents/Movimento di Riforma - Origine.pdf",
      anno: 2023,
      tipo: "Studio",
      cover: "/src/assets/origineMovimentoDiRiforma.jpg",
    },
    { nome: "Apocalisse", 
      file: "/documents/Apocalisse.pdf", 
      anno: 2023, tipo: "Studio",
      cover: "/src/assets/apocalisse.jpeg"
    },
    {
      nome: "Breve storia del Movimento di Riforma",
      file: "/documents/Breve storia del Movimento di Riforma.pdf",
      anno: 2023,
      tipo: "Storia",
      cover: "/src/assets/BreveStoriaDelMovimentoDiRiforma.jpg",
    },
    {
      nome: "Daniele di U. Smith",
      file: "/documents/Daniele di U. Smith.pdf",
      anno: 2023,
      tipo: "Studio",
      cover: "/src/assets/profezieDiDaniele.jpg",
    },
    {
      nome: "Fede fondamentale",
      file: "/documents/Fede Fondamentale.pdf",
      anno: 2023,
      tipo: "Dottrina",
      cover: "/src/assets/FedeFondamentale.jpg",
    },
    {
      nome: "Il futuro decifrato",
      file: "/documents/Il futuro decifrato.pdf",
      anno: 2023,
      tipo: "Studio",
      cover: "/src/assets/futuroDecifrato.jpeg",
    },
    {
      nome: "Vivere meglio - 2018",
      file: "/documents/Vivere meglio - 2018.pdf",
      anno: 2018,
      tipo: "Rivista",
      cover: "/src/assets/vivereMeglio.jpg",
    },
  ],
};

const getYearsFor = (items) => Array.from(new Set(items.map((item) => item.anno))).sort((a, b) => b - a);

const Pubblicazioni = () => {
  const [selectedSection, setSelectedSection] = useState("lezionari");
  const [selectedYear, setSelectedYear] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const resolveCoverSrc = (coverPath) => {
    if (!coverPath) return "";

    // Converte i path legacy /src/assets/... in URL valide in build/runtime Vite
    if (coverPath.startsWith("/src/assets/")) {
      try {
        const fileName = coverPath.replace("/src/assets/", "");
        return new URL(`../../assets/${fileName}`, import.meta.url).href;
      } catch {
        return "";
      }
    }

    return coverPath;
  };

  const activeCategory = categorieSidebar.find((cat) => cat.key === selectedSection);
  const currentItems = useMemo(() => pubblicazioni[selectedSection] || [], [selectedSection]);
  const anni = useMemo(() => getYearsFor(currentItems), [currentItems]);
  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return currentItems.filter((item) => {
      const byYear = selectedYear ? item.anno === Number(selectedYear) : true;
      const byQuery = query ? item.nome.toLowerCase().includes(query) : true;
      return byYear && byQuery;
    });
  }, [currentItems, searchQuery, selectedYear]);

  const handleSidebarClick = (section) => {
    setSelectedSection(section);
    setSelectedYear("");
    setSearchQuery("");
  };

  const handleDownload = async (url, title) => {
    if (!url) return;

    const safeFileName = title ? `${title}.pdf` : "documento.pdf";

    try {
      if ("showSaveFilePicker" in window) {
        const response = await fetch(encodeURI(url));
        if (!response.ok) throw new Error("Download non disponibile");

        const blob = await response.blob();
        const fileHandle = await window.showSaveFilePicker({
          suggestedName: safeFileName,
          types: [
            {
              description: "PDF",
              accept: { "application/pdf": [".pdf"] },
            },
          ],
        });

        const writable = await fileHandle.createWritable();
        await writable.write(blob);
        await writable.close();
        return;
      }
    } catch (error) {
      console.warn("Salvataggio con picker non riuscito, uso download standard.", error);
    }

    const link = document.createElement("a");
    link.href = encodeURI(url);
    link.download = safeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-white rounded-xl shadow-lg p-6 mb-8 md:mb-0">
          <h2 className="text-2xl font-bold mb-6 text-blue-900">Pubblicazioni</h2>
          <nav>
            {categorieSidebar.map((cat) => (
              <div key={cat.key} className="mb-4">
                <button
                  className={`w-full text-left font-semibold py-2 px-3 rounded-lg transition ${selectedSection === cat.key ? "bg-blue-100 text-blue-900" : "hover:bg-gray-100 text-gray-700"}`}
                  onClick={() => handleSidebarClick(cat.key)}
                >
                  {cat.label}
                </button>
              </div>
            ))}
          </nav>

          {/* Filtri user-friendly */}
          {anni.length > 0 && (
            <div className="mt-8">
              <label className="block text-sm font-bold text-gray-700 mb-2">Anno</label>
              <select
                className="w-full px-3 py-2 border rounded-lg mb-3"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                <option value="">Tutti gli anni</option>
                {anni.map((anno) => (
                  <option key={anno} value={anno}>{anno}</option>
                ))}
              </select>

              <label className="block text-sm font-bold text-gray-700 mb-2">Cerca titolo</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="Es. Apocalisse"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Pubblicazioni</h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-green-600 mx-auto rounded-full mb-4"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Esplora i materiali organizzati per categoria e anno. Usa i filtri per trovare velocemente il PDF desiderato.
            </p>
          </div>

          {/* Contenuto categoria selezionata */}
          <section>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{activeCategory?.label}</h2>
                <p className="text-sm text-gray-600 mt-1">{activeCategory?.description}</p>
              </div>
              <div className="text-sm text-gray-500">
                {filtered.length} {filtered.length === 1 ? "documento" : "documenti"}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-gray-500 bg-white rounded-xl shadow-sm p-6">
                Nessun documento trovato. Prova a cambiare anno o ricerca.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((doc) => (
                  <article
                    key={doc.nome}
                    className="bg-white rounded-xl shadow-md p-5 flex flex-col hover:shadow-xl transition border border-transparent hover:border-blue-300"
                  >
                    <div className="flex-1 flex flex-col items-center text-center">
                      {doc.cover ? (
                        <img
                          src={resolveCoverSrc(doc.cover)}
                          alt={doc.nome}
                          className="w-32 h-44 object-cover rounded mb-3 shadow cursor-pointer hover:scale-[1.02] transition"
                          loading="lazy"
                          onClick={() => handleDownload(doc.file, doc.nome)}
                          title="Clicca per scaricare il PDF"
                        />
                      ) : (
                        <div
                          className="w-32 h-44 bg-gradient-to-br from-blue-50 to-indigo-100 rounded mb-3 shadow flex items-center justify-center text-blue-700 text-xs font-semibold px-3 cursor-pointer hover:scale-[1.02] transition"
                          onClick={() => handleDownload(doc.file, doc.nome)}
                          title="Clicca per scaricare il PDF"
                        >
                          PDF
                        </div>
                      )}

                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{doc.nome}</h3>
                      <p className="text-xs text-gray-500 mb-3">Anno: {doc.anno}</p>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full mb-4">
                        {doc.tipo || "PDF"}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 mt-auto">Clicca sull'immagine per scaricare</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default Pubblicazioni;
