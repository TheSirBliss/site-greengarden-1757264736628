import Head from 'next/head';
import Link from 'next/link';
import Footer from '../../components/Footer';


const posts = [
  { title: "Come creare un giardino verticale", slug: "giardino-verticale", date: "2024-03-08", summary: "Scopri come creare un bellissimo giardino verticale per la tua casa!" },
  { title: "Guida alla potatura degli alberi da frutto", slug: "potatura-alberi-frutto", date: "2024-03-15", summary: "Impara le tecniche di potatura corrette per ottenere frutti abbondanti e sani." },
  { title: "Consigli per un prato perfetto", slug: "prato-perfetto", date: "2024-03-22", summary: "Segreti e consigli per un prato verde e rigoglioso tutto l'anno." },
  // Add more posts here...
];


const Blog = ({ title, description, keywords }) => {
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
          <h1 className="text-3xl font-bold mb-4 text-center">Blog</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div key={post.slug} className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-2">
                  <Link href={`/blog/posts/${post.slug}`} className="hover:underline">{post.title}</Link>
                </h2>
                <p className="text-gray-600 text-sm">{post.date}</p>
                <p className="text-gray-700 text-base">{post.summary}</p>
              </div>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Blog;

export async function getServerSideProps() {
  return {
    props: {
      title: 'GreenGarden - Blog',
      description: 'Leggi i nostri articoli e consigli sul giardinaggio.',
      keywords: 'blog, articoli, consigli, giardinaggio, tutorial'
    }
  }
}