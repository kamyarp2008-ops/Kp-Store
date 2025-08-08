import React from "react";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-yellow-500 text-black p-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">KP-Store</h1>
        <a href="tel:9496895873" className="font-semibold">📞 (949) 689-5873</a>
      </header>

      <main className="flex-1 p-8 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Partner With Us</h2>
        <p className="mb-6 text-gray-700">
          KP-Store is committed to working with authorized wholesalers and brands, including DeWalt, to bring high-quality products to Amazon customers. 
          We ensure compliance with brand policies for risk-free selling.
        </p>

        <form action="https://formspree.io/f/mqakkrvp" method="POST" className="space-y-4 bg-white p-6 rounded-lg shadow">
          <input name="name" placeholder="Your Name" required className="border p-2 w-full rounded" />
          <input name="email" type="email" placeholder="Your Email" required className="border p-2 w-full rounded" />
          <textarea name="message" placeholder="Your Message" rows="4" required className="border p-2 w-full rounded"></textarea>
          <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded font-semibold">
            Send
          </button>
        </form>
      </main>

      <footer className="bg-gray-800 text-white p-4 text-center">
        &copy; {new Date().getFullYear()} KP-Store | <a href="tel:9496895873">Call Us</a>
      </footer>
    </div>
  );
}