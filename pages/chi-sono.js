import Head from 'next/head';
import Link from 'next/link';
import Footer from '../components/Footer';

const ChiSono = ({ title, description, keywords }) => {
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
          <h1 className="text-3xl font-bold mb-4 text-center">Chi Siamo</h1>
          <section className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-lg">GreenGarden nasce dalla passione per la natura e la cura del verde. Crediamo che un giardino ben curato possa migliorare la qualità della vita, offrendo un luogo di relax e benessere. La nostra filosofia si basa sulla sostenibilità, utilizzando tecniche e prodotti eco-compatibili per rispettare l'ambiente e la salute delle persone. Ci impegniamo a fornire un servizio di alta qualità, personalizzato sulle esigenze di ogni cliente, per creare giardini unici e armoniosi.  Il nostro team è composto da esperti giardinieri con anni di esperienza nel settore, sempre aggiornati sulle ultime tecniche e tendenze del giardinaggio.</p>
            <img src="/images/team.jpg" alt="GreenGarden Team" className="mt-4 rounded-lg shadow-md w-full max-w-xl mx-auto" /> {/* Replace with actual image */}
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ChiSono;

export async function getServerSideProps() {
  return {
    props: {
      title: 'GreenGarden - Chi Siamo',
      description: 'Scopri la nostra storia e la nostra filosofia.',
      keywords: 'chi siamo, about us, storia, filosofia, team, giardinaggio'
    }
  }
}