import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white p-4 text-center mt-12"> {/* Added some top margin */}
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center"> {/* Responsive layout */}
        <p>&copy; {currentYear} GreenGarden - All rights reserved</p> {/* Updated copyright notice */}
        <div className="flex space-x-4 mt-4 md:mt-0"> {/* Added spacing and responsive margin */}
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
          <Link href="/cookie-policy" className="hover:underline">Cookie Policy</Link>
          <Link href="/terms-of-service" className="hover:underline">Terms of Service</Link> {/* Added Terms of Service */}
          {/* Add other links as needed (e.g., social media links) */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;