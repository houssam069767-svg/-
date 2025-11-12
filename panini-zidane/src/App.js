import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('all');

  const menuData = {
    panini: [
      { name: 'Frites croustillantes', price: 5, emoji: '🍟' },
      { name: 'Panini Mix (Saucisses + viande hachée)', price: 15, emoji: '🌯' },
      { name: 'Panini Hodoge', price: 10, emoji: '🌯' },
      { name: 'Panini Nogéte', price: 20, emoji: '🌯' },
      { name: 'Panini viande hachée bagri', price: 25, emoji: '🌯' },
      { name: 'Panini Dande', price: 17, emoji: '🌯' },
      { name: 'Panini Zidane', price: 25, emoji: '🌯', special: true },
      { name: 'Panini Thon', price: 8, emoji: '🌯' },
      { name: 'Panini Lanchon', price: 8, emoji: '🌯' },
      { name: 'Panini Spécial', price: 20, emoji: '🌯' },
      { name: 'Panini Double Spécial', price: 35, emoji: '🌯' },
    ],
    burger: [
      { name: 'Burger Cheese (avec frites)', price: 20, emoji: '🍔' },
      { name: 'Double Burger Cheese (avec frites)', price: 30, emoji: '🍔' },
    ],
    tacos: [
      { name: 'Frites croustillantes', price: 5, emoji: '🍟' },
      { name: 'Tacos Zidane', price: 40, emoji: '🌮', special: true },
      { name: 'Tacos Double', price: 45, emoji: '🌮' },
      { name: 'Tacos (viande hachée + Saucisses + dande)', price: 25, emoji: '🌮' },
      { name: 'Tacos viande hachée bagri', price: 30, emoji: '🌮' },
      { name: 'Tacos Spécial', price: 35, emoji: '🌮' },
      { name: 'Tacos Nogéte', price: 30, emoji: '🌮' },
    ],
    drinks: [
      { name: 'Tiramisu', price: 15, emoji: '🍨' },
      { name: 'Jus Avocat Oreo', price: 20, emoji: '🥤' },
      { name: 'Jus Avocat', price: 15, emoji: '🥤' },
      { name: 'Jus Banane ou Pomme Et des oranges', price: 10, emoji: '🥤' },
      { name: 'Jus Panaché', price: 15, emoji: '🥤' },
      { name: 'Boissons gazeuses', price: 5, emoji: '🥤' },
    ],
  };

  const filterMenu = () => {
    if (activeSection === 'all') {
      return Object.entries(menuData).flatMap(([category, items]) =>
        items.map(item => ({ ...item, category }))
      );
    }
    return menuData[activeSection].map(item => ({ ...item, category: activeSection }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-5xl sm:text-7xl font-extrabold text-black mb-4 tracking-tight animate-pulse">
              🐝 PANINI ZIDANE
            </h1>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              Le goût qui marque ! ⚡
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-black font-semibold">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📞</span>
                <span className="text-lg">06 07 91 74 01</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">📸</span>
                <span className="text-lg">@paninizidane</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Happy Hour Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              ⚡ HAPPY HOUR ZIDANE ⚡
            </h2>
            <p className="text-xl sm:text-2xl text-yellow-300 font-semibold">
              🕒 Tous les jours de 16h à 18h
            </p>
            <p className="text-2xl sm:text-3xl text-white font-bold mt-2">
              👉 -20% sur tous les Tacos et Jus
            </p>
          </div>
        </div>
      </div>

      {/* Menu Filter Buttons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {[
            { id: 'all', label: 'Tout le Menu', emoji: '🍽️' },
            { id: 'panini', label: 'Panini', emoji: '🌯' },
            { id: 'burger', label: 'Burger', emoji: '🍔' },
            { id: 'tacos', label: 'Tacos', emoji: '🌮' },
            { id: 'drinks', label: 'Boissons & Desserts', emoji: '🥤' },
          ].map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                activeSection === section.id
                  ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-500/50'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {section.emoji} {section.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filterMenu().map((item, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 ${
                item.special
                  ? 'border-yellow-400 shadow-yellow-500/30'
                  : 'border-gray-700'
              }`}
            >
              {item.special && (
                <div className="absolute -top-3 -right-3 bg-yellow-400 text-black font-bold px-4 py-1 rounded-full text-sm shadow-lg animate-bounce">
                  ⭐ SPÉCIAL
                </div>
              )}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                    {item.name}
                  </h3>
                  <div className="inline-block bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg text-xl">
                    {item.price} DH 💰
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Special Offer Section */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-black mb-6">
              🎉 OFFRE SPÉCIALE ZIDANE GOLD 🎉
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-black rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-4">🌯</div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">Panini Zidane</h3>
                <p className="text-white text-lg">Notre signature !</p>
                <div className="text-3xl font-bold text-yellow-400 mt-4">25 DH</div>
              </div>
              <div className="bg-black rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-4">🌮</div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">Tacos Zidane</h3>
                <p className="text-white text-lg">Le meilleur en ville !</p>
                <div className="text-3xl font-bold text-yellow-400 mt-4">40 DH</div>
              </div>
              <div className="bg-black rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-4">🥤</div>
                <h3 className="text-2xl font-bold text-yellow-400 mb-2">Jus Avocat Oreo</h3>
                <p className="text-white text-lg">Délicieux et unique !</p>
                <div className="text-3xl font-bold text-yellow-400 mt-4">20 DH</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black py-8 border-t-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-yellow-400 mb-4">📍 PANINI ZIDANE</h3>
          <p className="text-white text-lg mb-2">Le goût qui marque !</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-yellow-400 font-semibold mt-4">
            <span>📞 06 07 91 74 01</span>
            <span className="hidden sm:inline">|</span>
            <span>📸 @paninizidane</span>
          </div>
          <p className="text-gray-500 mt-6">© 2025 Panini Zidane. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
