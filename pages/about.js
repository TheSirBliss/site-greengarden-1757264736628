import Head from 'next/head';
import Link from 'next/link';
import Footer from '../components/Footer';

const About = ({ title, description, keywords }) => {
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
          <h1 className="text-3xl font-bold mb-4 text-center">About GreenGarden</h1>
          <section className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-lg">GreenGarden is a passionate team of gardening experts dedicated to transforming your outdoor spaces into beautiful, thriving environments. We believe that a well-maintained garden enhances the quality of life, offering a place of relaxation and well-being. Our philosophy centers around sustainability, using eco-friendly techniques and products to respect the environment and the health of our clients. We are committed to providing high-quality, personalized service tailored to the needs of each client, creating unique and harmonious gardens.</p>
            <img src="/images/about-us.jpg" alt="GreenGarden Team" className="mt-4 rounded-lg shadow-md w-full max-w-xl mx-auto" /> {/* Replace with actual image */}
            <p className="mt-4">Our team comprises experienced gardeners, landscape designers, and arborists, all committed to excellence and innovation. We stay up-to-date with the latest techniques and trends in gardening, ensuring that your garden receives the best possible care.</p>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;

export async function getServerSideProps() {
  return {
    props: {
      title: 'GreenGarden - About Us',
      description: 'Learn more about GreenGarden, our mission, and our team of experts.',
      keywords: 'about us, our mission, team, gardening experts, landscaping'
    }
  }
}