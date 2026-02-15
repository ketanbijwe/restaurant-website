
export default function Home() {
  return (
    <>
      {/* Hero Section with immersive background and call-to-action */}
      <section className="relative flex flex-col items-center justify-center min-h-[60vh] text-center py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-orange-400/60 via-yellow-200/60 to-orange-100/80 blur-2xl scale-110" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 text-white drop-shadow-xl tracking-tight animate-fade-in-up">Savor Restaurant</h1>
          <p className="text-2xl md:text-3xl text-orange-50 mb-8 font-medium animate-fade-in-up delay-100">Delight in every bite. Experience the best cuisine in town.</p>
          <a href="#menu" className="inline-block bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-400 hover:from-orange-600 hover:to-yellow-500 text-white font-bold px-8 py-4 rounded-full shadow-lg text-xl transition-all duration-200 animate-bounce">View Menu</a>
        </div>
        {/* Hero image grid */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-0 flex gap-4 opacity-90 animate-fade-in-up delay-200">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80" alt="Dish 1" className="w-32 h-32 object-cover rounded-2xl shadow-lg border-4 border-white" />
          <img src="https://images.unsplash.com/photo-1516685018646-5499d0a7d42f?auto=format&fit=crop&w=400&q=80" alt="Dish 2" className="w-32 h-32 object-cover rounded-2xl shadow-lg border-4 border-white" />
          <img src="https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80" alt="Dish 3" className="w-32 h-32 object-cover rounded-2xl shadow-lg border-4 border-white" />
        </div>
      </section>

      {/* Menu Section with elegant cards */}
      <section id="menu" className="relative z-10 max-w-5xl mx-auto py-16 px-4">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-orange-600 drop-shadow-lg">Our Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Starters */}
          <div className="bg-white/90 rounded-3xl shadow-xl p-8 border-t-8 border-orange-400 hover:scale-105 transition-transform duration-200">
            <h3 className="font-bold text-2xl mb-4 text-orange-500">Starters</h3>
            <ul className="space-y-2 text-lg text-gray-700">
              <li>Bruschetta <span className="float-right font-semibold text-orange-400">$8</span></li>
              <li>Caprese Salad <span className="float-right font-semibold text-orange-400">$10</span></li>
              <li>Garlic Bread <span className="float-right font-semibold text-orange-400">$6</span></li>
            </ul>
          </div>
          {/* Mains */}
          <div className="bg-white/90 rounded-3xl shadow-xl p-8 border-t-8 border-yellow-400 hover:scale-105 transition-transform duration-200">
            <h3 className="font-bold text-2xl mb-4 text-yellow-500">Mains</h3>
            <ul className="space-y-2 text-lg text-gray-700">
              <li>Margherita Pizza <span className="float-right font-semibold text-yellow-400">$15</span></li>
              <li>Spaghetti Carbonara <span className="float-right font-semibold text-yellow-400">$18</span></li>
              <li>Grilled Salmon <span className="float-right font-semibold text-yellow-400">$22</span></li>
            </ul>
          </div>
          {/* Desserts */}
          <div className="bg-white/90 rounded-3xl shadow-xl p-8 border-t-8 border-pink-300 hover:scale-105 transition-transform duration-200">
            <h3 className="font-bold text-2xl mb-4 text-pink-400">Desserts</h3>
            <ul className="space-y-2 text-lg text-gray-700">
              <li>Tiramisu <span className="float-right font-semibold text-pink-400">$9</span></li>
              <li>Panna Cotta <span className="float-right font-semibold text-pink-400">$8</span></li>
              <li>Gelato <span className="float-right font-semibold text-pink-400">$7</span></li>
            </ul>
          </div>
          {/* Drinks */}
          <div className="bg-white/90 rounded-3xl shadow-xl p-8 border-t-8 border-blue-300 hover:scale-105 transition-transform duration-200">
            <h3 className="font-bold text-2xl mb-4 text-blue-400">Drinks</h3>
            <ul className="space-y-2 text-lg text-gray-700">
              <li>Espresso <span className="float-right font-semibold text-blue-400">$4</span></li>
              <li>Fresh Lemonade <span className="float-right font-semibold text-blue-400">$5</span></li>
              <li>Red Wine <span className="float-right font-semibold text-blue-400">$8</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Section with photo and story */}
      <section className="relative z-10 py-20 px-4 flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
        <img src="https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80" alt="Restaurant interior" className="w-72 h-72 object-cover rounded-3xl shadow-2xl border-4 border-orange-100 mb-8 md:mb-0" />
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl font-extrabold mb-4 text-orange-600 drop-shadow-lg">About Us</h2>
          <p className="text-lg text-gray-700 max-w-xl mx-auto md:mx-0">
            Savor Restaurant is a family-owned gem in the heart of the city, serving delicious, authentic cuisine made with love and the freshest ingredients. Our mission is to create memorable dining experiences for every guest.
          </p>
        </div>
      </section>

      {/* Contact Section with vibrant card */}
      <section className="relative z-10 max-w-2xl mx-auto bg-gradient-to-br from-orange-100 via-yellow-50 to-orange-200 rounded-3xl shadow-2xl p-12 text-center mt-12 mb-20 border-4 border-orange-200">
        <h2 className="text-3xl font-bold mb-4 text-orange-500">Contact</h2>
        <p className="mb-2 text-lg">123 Main Street, Food City</p>
        <p className="mb-2 text-lg">Phone: (123) 456-7890</p>
        <p className="mb-6 text-lg">Email: info@savorrestaurant.com</p>
        <a href="mailto:info@savorrestaurant.com" className="inline-block bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-400 hover:from-orange-600 hover:to-yellow-500 text-white font-bold px-8 py-4 rounded-full shadow-lg text-xl transition-all duration-200">Email Us</a>
      </section>
    </>
  );
}
