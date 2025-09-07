import Link from 'next/link';

const servicesData = [
  {"name": "Manutenzione giardini", "description": "Cura periodica del verde e potature."},
  {"name": "Progettazione", "description": "Creazione di spazi verdi personalizzati."},
  {"name": "Potatura alberi", "description": "Potatura professionale di alberi di ogni dimensione."},
  {"name": "Installazione irrigazione", "description": "Progettazione e installazione di sistemi di irrigazione efficienti."},
  {"name": "Trattamenti antiparassitari", "description": "Trattamenti ecologici per la protezione delle piante."},
  {"name": "Pacciamatura", "description": "Applicazione di pacciamatura per la conservazione dell'umidità del terreno."},
  {"name": "Concimazione", "description": "Concimazione mirata per la crescita sana delle piante."},
  {"name": "Creazione prati", "description": "Semina e manutenzione di prati verdi e rigogliosi."},
  {"name": "Realizzazione aiuole", "description": "Creazione di aiuole fiorite e decorative."},
  {"name": "Pulizia e rimozione rifiuti", "description": "Pulizia completa del giardino e smaltimento dei rifiuti."},
  {"name": "Consulenza giardino", "description": "Consulenza personalizzata per la cura e la gestione del tuo giardino."}
];

export default function Services() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-primary text-white p-4">
        <ul className="flex justify-center">
          <li className="mx-4"><Link href="/">Home</Link></li>
          <li className="mx-4"><Link href="/services">Servizi</Link></li>
          <li className="mx-4"><Link href="/testimonials">Testimonianze</Link></li>
          <li className="mx-4"><Link href="/contact">Contatti</Link></li>
          <li className="mx-4"><Link href="/chi-sono">Chi Sono</Link></li>
        </ul>
      </nav>

      <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4 text-center">I Nostri Servizi</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-2">{service.name}</h2>
              <p>{service.description}</p>
              <button className="bg-primary text-white px-4 py-2 rounded-md mt-4 hover:bg-green-700">Prenota</button>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-primary text-white p-4 text-center">
        <p>&copy; 2024 GreenGarden</p>
      </footer>
    </div>
  );
}