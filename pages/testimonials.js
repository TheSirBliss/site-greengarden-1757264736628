import Head from 'next/head';
import Link from 'next/link';
import Footer from '../components/Footer';

const testimonialsData = [
  { author: "Mario Rossi", quote: "Servizio eccellente e professionale!" },
  { author: "Anna Bianchi", quote: "Il mio giardino non è mai stato così bello." },
  { author: "Giovanni Verdi", quote: "Consigliatissimo!  Grande professionalità e attenzione ai dettagli." },
  { author: "Maria Verdi", quote: "Ho apprezzato molto la puntualità e la cura nell'esecuzione del lavoro." },
  { author: "Luca Rossi", quote: "Un servizio impeccabile, dal preventivo alla realizzazione finale.  Consigliatissimo!" }
];


const Testimonials = ({ title, description, keywords }) => {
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
          <h1 className="text-3xl font-bold mb-4 text-center">Testimonianze</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonialsData.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <p className="italic text-lg mb-2">{testimonial.quote}</p>
                <p className="text-right font-medium">- {testimonial.author}</p>
              </div>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Testimonials;

export async function getServerSideProps() {
  return {
    props: {
      title: 'GreenGarden - Testimonials',
      description: 'Read what our satisfied customers have to say about our services.',
      keywords: 'testimonials, reviews, customer feedback, gardening services'
    }
  }
}