import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function Shop() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const tagFilter = searchParams.get('tag') || '';

  const [activeCategory, setActiveCategory] = useState(category || 'all');
  const [sort, setSort] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 800]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedBrands, setSelectedBrands] = useState([]);

  useEffect(() => { setActiveCategory(category || 'all'); }, [category]);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const allBrands = [...new Set(products.map(p => p.brand))];

  const filtered = useMemo(() => {
    let list = [...products];
    if (query) list = list.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.brand.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase()));
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
    if (tagFilter) list = list.filter(p => p.tags.includes(tagFilter));
    if (selectedBrands.length) list = list.filter(p => selectedBrands.includes(p.brand));
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sort) {
      case 'price-asc': return list.sort((a, b) => a.price - b.price);
      case 'price-desc': return list.sort((a, b) => b.price - a.price);
      case 'rating': return list.sort((a, b) => b.rating - a.rating);
      case 'newest': return list.filter(p => p.tags.includes('new')).concat(list.filter(p => !p.tags.includes('new')));
      default: return list.sort((a, b) => b.tags.includes('bestseller') - a.tags.includes('bestseller'));
    }
  }, [activeCategory, sort, priceRange, selectedBrands, query, tagFilter]);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  const clearFilters = () => { setSelectedBrands([]); setPriceRange([0, 800]); setSort('featured'); };

  const title = query ? `Search: "${query}"` : tagFilter ? tagFilter.charAt(0).toUpperCase() + tagFilter.slice(1) : category ? categories.find(c => c.id === category)?.name || 'Shop' : 'All Pieces';

  return (
    <div className="shop-page page-enter">
      <div className="shop-header">
        <div className="container">
          <div className="shop-header-inner">
            <div>
              <h1 className="shop-title">{title}</h1>
              <p className="shop-count">{filtered.length} piece{filtered.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="shop-controls">
              <button className="filter-toggle" onClick={() => setFilterOpen(!filterOpen)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="20" y2="18"/>
                </svg>
                Filter {selectedBrands.length > 0 && `(${selectedBrands.length})`}
              </button>
              <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="category-pills">
        <div className="container">
          <div className="pills-wrap">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          {/* Sidebar Filter */}
          <aside className={`shop-sidebar ${filterOpen ? 'open' : ''}`}>
            <div className="sidebar-head">
              <h3>Filter</h3>
              {(selectedBrands.length > 0 || priceRange[1] < 800) && (
                <button className="clear-filters" onClick={clearFilters}>Clear All</button>
              )}
            </div>

            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="price-range">
                <span>${priceRange[0]}</span>
                <input type="range" min="0" max="800" step="10" value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])} />
                <span>${priceRange[1]}</span>
              </div>
            </div>

            <div className="filter-group">
              <h4>Brand</h4>
              <div className="filter-options">
                {allBrands.map(b => (
                  <label key={b} className="filter-check">
                    <input type="checkbox" checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)} />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="products-area">
            {filtered.length === 0 ? (
              <div className="no-results">
                <h3>No pieces found</h3>
                <p>Try adjusting your filters or search query.</p>
                <button className="btn-outline" onClick={clearFilters}>Clear Filters</button>
              </div>
            ) : (
              <div className="products-grid-shop">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} style={{ animationDelay: `${Math.min(i, 8) * 0.07}s` }} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
