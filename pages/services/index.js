import Link from 'next/link';

export default function Services() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-primary text-white p-4">
        {/* Navigation bar (same as before) */}
      </nav>

      <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4 text-center">Our Services</h1>
        <p>We offer a wide range of services to meet your gardening needs.</p>
        <ul>
          <li><Link href="/services/design">Garden Design</Link></li>
          <li><Link href="/services/maintenance">Garden Maintenance</Link></li>
          {/* Add more service links here */}
        </ul>
      </main>

      <footer className="bg-primary text-white p-4 text-center">
        <p>&copy; 2024 GreenGarden</p>
      </footer>
    </div>
  );
}