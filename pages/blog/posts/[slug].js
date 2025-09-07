import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Footer from '../../../components/Footer';

// Sample blog post data (replace with your data fetching mechanism)
const blogPosts = {
  "giardino-verticale": {
    title: "Come creare un giardino verticale",
    date: "2024-03-08",
    content: "## Come creare un giardino verticale\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  "potatura-alberi-frutto": {
    title: "Guida alla potatura degli alberi da frutto",
    date: "2024-03-15",
    content: "## Guida alla potatura degli alberi da frutto\n\nSed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  // Add more posts here...
};

const BlogPost = () => {
  const router = useRouter();
  const { slug } = router.query;
  const post = blogPosts[slug];

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <>
      <Head>
        <title>GreenGarden - {post.title}</title>
        <meta name="description" content={`Leggi l'articolo completo su ${post.title}`} />
        <meta name="keywords" content={`blog, articolo, giardinaggio, ${post.title.split(' ').join(',')}`} />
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
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <p className="text-gray-600 text-sm mb-4">{post.date}</p>
          <div dangerouslySetInnerHTML={{ __html: post.content }} /> {/* Use dangerouslySetInnerHTML for markdown rendering */}
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogPost;
