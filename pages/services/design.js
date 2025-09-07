import Head from 'next/head';
import Link from 'next/link';
import Footer from '../../components/Footer';

const DesignPage = ({ title, description, keywords }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
      </Head>
      <div className="bg-gray-100 min-h-screen">
        <nav className="bg-primary text-white p-4">
          <ul className="flex justify-center space-x-6">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/services" className="hover:underline">Servizi</Link></li>
            <li><Link href="/testimonials" className="hover:underline">Testimonianze</Link></li>
            <li><Link href="/contact" className="hover:underline">Contatti</Link></li>
            <li><Link href="/chi-sono" className="hover:underline">Chi Sono</Link></li>
            <li><Link href="/blog" className="hover:underline">Blog</Link></li>
          </ul>
        </nav>

        <main className="container mx-auto p-8">
          <h1 className="text-3xl font-bold mb-4 text-center">Progettazione Giardini</h1>
          <section className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-lg">Trasformiamo i tuoi sogni in realtà, creando giardini unici e personalizzati.  Il nostro team di esperti paesaggisti lavora a stretto contatto con te per comprendere le tue esigenze e preferenze, progettando spazi verdi che riflettano il tuo stile e migliorino la tua qualità di vita.  Offriamo una vasta gamma di servizi di progettazione, tra cui:</p>
            <ul className="list-disc list-inside mt-4">
              <li>Consulenza iniziale e sopralluogo</li>
              <li>Progettazione di giardini di diverse dimensioni e stili</li>
              <li>Selezione di piante e fiori adatti al tuo clima e terreno</li>
              <li>Creazione di rendering e planimetrie 3D</li>
              <li>Gestione delle autorizzazioni e permessi necessari</li>
            </ul>
            <p className="mt-4">Contattaci per una consulenza gratuita e inizia a progettare il giardino dei tuoi sogni!</p>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default DesignPage;

export async function getServerSideProps() {
  return {
    props: {
      title: 'GreenGarden - Progettazione Giardini',
      description: 'Creiamo giardini unici e personalizzati, trasformando i tuoi sogni in realtà.',
      keywords: 'progettazione giardini, design giardini, paesaggismo, giardino personalizzato'
    }
  }
}