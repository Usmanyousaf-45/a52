export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-6 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-600">MySite</h1>
        <div className="flex gap-4">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/about" className="hover:text-blue-600">About</a>
          <a href="/contact" className="hover:text-blue-600">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-5xl font-extrabold text-gray-800 mb-4">
          Hero with Navbar 🚀
        </h2>
        <p className="text-lg text-gray-600 mb-6 max-w-xl">
          This homepage includes a simple navigation bar and a hero section.
        </p>
        <a
          href="/products"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800"
        >
          View Products
        </a>
      </section>
    </main>
  );
}
