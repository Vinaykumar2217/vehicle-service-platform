'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

const categories = [
  'All',
  'Helmets',
  'Engine Oil',
  'Tyres',
  'Batteries',
  'Seat Covers',
  'Car Care Kits',
  'Mobile Holders',
  'Dash Cameras',
  'Floor Mats',
  'Cleaning Products',
];

const brands = ['All', 'AGV', 'Mobil', 'Michelin', 'Amaron', 'Covercraft', '3M', 'Xiaomi', 'AutoForm', 'Mothers'];

const products = [
  {
    id: 1,
    name: 'Apex Pro Helmet',
    brand: 'AGV',
    category: 'Helmets',
    price: 7999,
    rating: 4.9,
    reviews: 320,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Synthetic Engine Oil 5L',
    brand: 'Mobil',
    category: 'Engine Oil',
    price: 2499,
    rating: 4.8,
    reviews: 540,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Premium Tyre Set',
    brand: 'Michelin',
    category: 'Tyres',
    price: 18999,
    rating: 4.7,
    reviews: 210,
    stock: 'Limited',
    image: 'https://images.unsplash.com/photo-1549399535-1c3f4f0f9e8e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'Car Battery 42Ah',
    brand: 'Amaron',
    category: 'Batteries',
    price: 6499,
    rating: 4.6,
    reviews: 410,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1627729297567-f0f8ba0f4f1f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    name: 'Leather Seat Covers',
    brand: 'Covercraft',
    category: 'Seat Covers',
    price: 4999,
    rating: 4.8,
    reviews: 180,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    name: 'Complete Car Care Kit',
    brand: '3M',
    category: 'Car Care Kits',
    price: 2999,
    rating: 4.9,
    reviews: 670,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 7,
    name: 'Magnetic Mobile Holder',
    brand: 'Xiaomi',
    category: 'Mobile Holders',
    price: 1299,
    rating: 4.5,
    reviews: 95,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 8,
    name: '4K Dash Camera',
    brand: 'Xiaomi',
    category: 'Dash Cameras',
    price: 5999,
    rating: 4.7,
    reviews: 260,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 9,
    name: 'All Weather Floor Mats',
    brand: 'AutoForm',
    category: 'Floor Mats',
    price: 3499,
    rating: 4.8,
    reviews: 150,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1471174617910-3b1a0d7ae7c6?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 10,
    name: 'Eco Interior Cleaner',
    brand: 'Mothers',
    category: 'Cleaning Products',
    price: 999,
    rating: 4.6,
    reviews: 220,
    stock: 'In Stock',
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=900&q=80',
  },
];

export default function AccessoriesPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState(25000);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;
      const matchesPrice = product.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });

    switch (sortBy) {
      case 'price-low':
        return result.sort((a, b) => a.price - b.price);
      case 'price-high':
        return result.sort((a, b) => b.price - a.price);
      case 'rating':
        return result.sort((a, b) => b.rating - a.rating);
      default:
        return result;
    }
  }, [search, selectedCategory, selectedBrand, maxPrice, sortBy]);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-slate-950 via-black to-slate-900 p-6 shadow-2xl shadow-sky-950/30 md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-300">Accessories Marketplace</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Premium automotive essentials for every drive</h1>
              <p className="mt-3 max-w-2xl text-gray-300">
                Shop helmets, engine oil, tyres, batteries, and interior accessories from trusted Bengaluru brands.
              </p>
            </div>
            <Link href="/booking" className="rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-3 font-semibold text-white transition hover:scale-[1.02]">
              Book Installation
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-zinc-900/90 p-4 md:grid-cols-2 xl:grid-cols-5">
          <div className="xl:col-span-2">
            <label className="mb-2 block text-sm text-white/70">Search</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-sky-400"
            >
              {categories.map((category) => (
                <option key={category} value={category} className="text-black">
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">Brand</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-sky-400"
            >
              {brands.map((brand) => (
                <option key={brand} value={brand} className="text-black">
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-sky-400"
            >
              <option value="featured" className="text-black">Featured</option>
              <option value="price-low" className="text-black">Price: Low to High</option>
              <option value="price-high" className="text-black">Price: High to Low</option>
              <option value="rating" className="text-black">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="mt-4 rounded-3xl border border-white/10 bg-zinc-900/90 p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-white/70">
              Showing <span className="font-semibold text-white">{filteredProducts.length}</span> premium products
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm text-white/70">Max Price</label>
              <input
                type="range"
                min="500"
                max="25000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-sky-400"
              />
              <span className="min-w-20 text-sm font-semibold text-sky-300">₹{maxPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-sky-400/40">
              <img src={product.image} alt={product.name} className="h-48 w-full object-cover transition duration-300 group-hover:scale-105" />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-300">
                    {product.category}
                  </span>
                  <span className="text-sm text-white/60">{product.stock}</span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-white">{product.name}</h3>
                <p className="mt-1 text-sm text-white/60">{product.brand}</p>

                <div className="mt-3 flex items-center gap-2 text-sm text-yellow-400">
                  <span>★</span>
                  <span>{product.rating}</span>
                  <span className="text-white/50">({product.reviews} reviews)</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-2xl font-semibold text-white">₹{product.price.toLocaleString()}</div>
                  <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">Fast Delivery</div>
                </div>

                <div className="mt-5 flex gap-2">
                  <button className="flex-1 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/20">
                    Add to Cart
                  </button>
                  <button className="flex-1 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:scale-[1.02]">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-8 rounded-3xl border border-white/10 bg-zinc-900/90 p-8 text-center text-white/70">
            No products match your current filters. Try adjusting your search or price range.
          </div>
        )}
      </section>
    </main>
  );
}
