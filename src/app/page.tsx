import Image from "next/image";

export default function HomePage() {
  return (
    <main className="bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-pink-600">Fashion Store</h1>
          <ul className="flex gap-6">
            <li><a href="#home" className="hover:text-pink-600">Home</a></li>
            <li><a href="#about" className="hover:text-pink-600">About</a></li>
            <li><a href="#services" className="hover:text-pink-600">Services</a></li>
            <li><a href="#contact" className="hover:text-pink-600">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="container mx-auto flex flex-col md:flex-row items-center py-16 gap-8 scroll-mt-20">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl font-bold mb-4 text-pink-600">Welcome to Fashion Store</h2>
          <p className="text-lg mb-6">Discover the latest trends in fashion with us. We bring modern, stylish clothing at affordable prices.</p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <Image src="/ebu.jpg" alt="Home Fashion" width={500} height={350} className="rounded-lg shadow-md"/>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto flex flex-col md:flex-row-reverse items-center py-16 gap-8 bg-gray-100 scroll-mt-20">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="mb-6">We are a modern fashion brand bringing stylish clothing to everyone. Our mission is to make you look elegant and confident.</p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <Image src="/vg.jpg" alt="About Fashion" width={500} height={350} className="rounded-lg shadow-md"/>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto flex flex-col md:flex-row items-center py-16 gap-8 scroll-mt-20">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="mb-6">We provide custom clothing, styling advice, and an amazing online shopping experience. Explore our latest collections and offers.</p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <Image src="/ac.jpg" alt="Services Fashion" width={500} height={350} className="rounded-lg shadow-md"/>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto flex flex-col md:flex-row-reverse items-center py-16 gap-8 bg-gray-100 scroll-mt-20">
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p className="mb-6">
            Have questions? Reach us at{" "}
            <span className="font-semibold">info@fashionstore.com</span><br/>
            or call <span className="font-semibold">+92 300 1234567</span>.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <Image src="/inc.jpg" alt="Contact Fashion" width={500} height={350} className="rounded-lg shadow-md"/>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-4">
        © 2025 Fashion Store. All rights reserved.
      </footer>
    </main>
  );
}
