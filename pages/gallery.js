import Head from 'next/head';
import Link from 'next/link';
import Footer from '../components/Footer';

// Sample gallery images (replace with your actual image data)
const galleryImages = [
  { src: '/images/gallery1.jpg', alt: 'Garden Design 1' },
  { src: '/images/gallery2.jpg', alt: 'Garden Maintenance 1' },
  { src: '/images/gallery3.jpg', alt: 'Landscaping Project 1' },
  { src: '/images/gallery4.jpg', alt: 'Flower Bed Design 1' },
  { src: '/images/gallery5.jpg', alt: 'Tree Pruning 1' },
  // Add more images here...
];

const Gallery = ({ title, description, keywords }) => {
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
          <h1 className="text-3xl font-bold mb-4 text-center">Gallery</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image) => (
              <img key={image.src} src={image.src} alt={image.alt} className="w-full h-auto object-cover rounded-lg shadow-md" />
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Gallery;

export async function getServerSideProps() {
  return {
    props: {
      title: 'GreenGarden - Gallery',
      description: 'Browse our gallery of stunning garden designs and landscaping projects.',
      keywords: 'gallery, images, photos, garden design, landscaping, projects'
    }
  }
}