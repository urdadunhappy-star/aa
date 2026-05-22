"use client";
import React, { useState } from 'react';
import productsData from '../products_database.json';

export default function Store() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="bg-white min-h-screen p-8 text-black">
      <header className="mb-12">
        <h1 className="text-3xl font-bold uppercase tracking-tighter">Aura Studio</h1>
        <p className="text-gray-500">Curated 2026 Fashion Essentials</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {productsData.map((product) => (
          <div key={product.id} className="border border-gray-100 p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <img src={product.imageSrc} alt={product.name} className="w-full h-64 object-cover rounded-lg mb-4" />
            <div className="flex justify-between items-start">
              <h2 className="font-bold text-lg">{product.name}</h2>
              <span className="font-mono font-bold">${product.price}</span>
            </div>
            <p className="text-xs text-amber-600 font-bold mt-1">★ {product.rating} ({product.reviewCount} reviews)</p>
            <p className="text-sm text-gray-600 mt-2">{product.description}</p>
            <button className="w-full bg-black text-white mt-4 py-2 rounded-lg font-bold hover:bg-neutral-800 transition">
              Add to Bag
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}