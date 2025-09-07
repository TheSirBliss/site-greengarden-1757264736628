import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-primary text-white p-4">
        <ul className="flex justify-center">
          <li className="mx-4"><Link href="/">Home</Link></li>
          <li className="mx-4"><Link href="/services">Servizi</Link></li>
          <li className="mx-4"><Link href="/testimonials">Testimonianze</Link></li>
          <li className="mx-4"><Link href="/contact">Contatti</Link></li>
        </ul>
      </nav>

      <header className="bg-secondary text-white py-20 text-center">
        <h1 className="text-5xl font-bold">GreenGarden</h1>
        <p className="text-2xl mt-4">Il tuo giardino, la nostra passione.</p>
      </header>

      <main className="container mx-auto p-8">
        <section className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">I nostri servizi</h2>
          <p>Offriamo una vasta gamma di servizi per la cura del tuo giardino, dalla progettazione alla manutenzione.</p>
          {/* Aggiungere dettagli sui servizi */}
        </section>
      </main>

      <footer className="bg-primary text-white p-4 text-center">
        <p>&copy; 2024 GreenGarden</p>
      </footer>
    </div>
  );
}