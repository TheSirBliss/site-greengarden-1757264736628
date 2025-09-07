import Head from 'next/head';
import Link from 'next/link';
import Footer from '../components/Footer';

const PrivacyPolicy = ({ title, description, keywords }) => {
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
          <h1 className="text-3xl font-bold mb-4 text-center">Privacy Policy</h1>
          <section className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-lg">
              This is a placeholder for GreenGarden's Privacy Policy.  We are committed to protecting your privacy and handling your personal data responsibly.  This policy outlines how we collect, use, and protect your information.  We will update this policy as needed to comply with all applicable laws and regulations.  For specific questions, please contact us.
            </p>
            {/* Add detailed privacy policy information here */}
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default PrivacyPolicy;

export async function getServerSideProps() {
  return {
    props: {
      title: 'GreenGarden - Privacy Policy',
      description: 'Learn about GreenGarden\'s commitment to protecting your privacy.',
      keywords: 'privacy, policy, privacy policy, data protection, personal information'
    }
  }
}