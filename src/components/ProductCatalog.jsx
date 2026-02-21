import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import './ProductCatalog.css';

const ProductCatalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStock, setFilterStock] = useState('all'); // 'all', 'available', 'out'

  useEffect(() => {
    fetch('/products.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el catálogo');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStock = filterStock === 'all' ||
                        (filterStock === 'available' && product.stock) ||
                        (filterStock === 'out' && !product.stock);
    
    return matchesSearch && matchesStock;
  });

  if (loading) {
    return (
      <div className="catalog-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Cargando productos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalog-container">
        <div className="error-message">
          <h2>⚠️ Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="catalog-container">
      <header className="catalog-header">
        <h1 className="catalog-title">Mi Catálogo</h1>
        <p className="catalog-subtitle">Descubre nuestros productos exclusivos</p>
      </header>

      <div className="catalog-filters">
        <div className="search-box">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-buttons">
          <button
            className={`filter-btn ${filterStock === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStock('all')}
          >
            Todos
          </button>
          <button
            className={`filter-btn ${filterStock === 'available' ? 'active' : ''}`}
            onClick={() => setFilterStock('available')}
          >
            Disponibles
          </button>
          <button
            className={`filter-btn ${filterStock === 'out' ? 'active' : ''}`}
            onClick={() => setFilterStock('out')}
          >
            Agotados
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-results">
          <p>No se encontraron productos que coincidan con tu búsqueda.</p>
        </div>
      ) : (
        <>
          <div className="products-count">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
          </div>
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProductCatalog;
