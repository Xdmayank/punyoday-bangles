import { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';

export default function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat = selectedCategory === 'all' || product.categoryId === selectedCategory;
      const matchesBest = !onlyBestsellers || product.bestseller;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCat && matchesBest && matchesQuery;
    });
  }, [selectedCategory, searchQuery, onlyBestsellers]);

  return (
    <>
      <SEOHead
        title={activeCategoryObj ? `${activeCategoryObj.name} Wholesale` : 'Our Collections'}
        description="Browse wholesale Plastic Bangles, Lakh Bangles, Kashmiri, Fancy, Designer, Bracelet, Traditional Rajasthani & Latest 2026 bangle collections."
      />

      <section className="page-banner">
        <div className="container">
          <h1>{activeCategoryObj ? activeCategoryObj.name : 'Our Bangle Collections'}</h1>
          <p>
            {activeCategoryObj
              ? activeCategoryObj.shortDesc
              : 'Explore all 8 wholesale bangle categories crafted in Pali, Rajasthan for retailers and distributors across India.'}
          </p>
        </div>
      </section>

      <section className="section-pad section-cream">
        <div className="container">
          {/* Filter & Search Bar */}
          <div className="filter-bar">
            <div className="filter-controls">
              <div className="search-input-wrap">
                <Search size={18} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by bangle name, SKU, or style..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <button
                type="button"
                className={`filter-pill ${onlyBestsellers ? 'active' : ''}`}
                onClick={() => setOnlyBestsellers((prev) => !prev)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Sparkles size={15} />
                Bestsellers Only
              </button>
            </div>

            <div className="filter-pills" role="tablist" aria-label="Product categories">
              <button
                type="button"
                className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All Categories ({PRODUCTS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
          >
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
              Showing <strong>{filteredProducts.length}</strong> wholesale designs
              {activeCategoryObj ? ` in ${activeCategoryObj.name}` : ''}
            </p>
            <Link to="/wholesale" className="btn btn-outline-maroon btn-sm">
              <SlidersHorizontal size={15} /> Need Custom Bulk Assortment?
            </Link>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div
              className="form-card"
              style={{ textAlign: 'center', padding: '3.5rem 1.5rem', maxWidth: '540px', margin: '0 auto' }}
            >
              <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>No matching bangles found</h3>
              <p style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                className="btn btn-maroon"
                onClick={() => {
                  setSearchQuery('');
                  setOnlyBestsellers(false);
                  handleCategoryChange('all');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
