import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { nombre, descripcion, precio, talla, color, imagen, stock } = product;

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={`/images/${imagen}`} 
          alt={nombre}
          className="product-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x400/e0e0e0/666666?text=Sin+Imagen';
          }}
        />
        {!stock && (
          <div className="stock-badge out-of-stock">Agotado</div>
        )}
        {stock && (
          <div className="stock-badge in-stock">Disponible</div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{nombre}</h3>
        <p className="product-description">{descripcion}</p>
        
        <div className="product-details">
          {talla && talla.length > 0 && (
            <div className="detail-section">
              <span className="detail-label">Tallas:</span>
              <div className="size-options">
                {talla.map((size, index) => (
                  <span key={index} className="size-badge">{size}</span>
                ))}
              </div>
            </div>
          )}
          
          {color && color.length > 0 && (
            <div className="detail-section">
              <span className="detail-label">Colores:</span>
              <div className="color-options">
                {color.map((c, index) => (
                  <span key={index} className="color-badge">{c}</span>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="product-footer">
          <span className="product-price">${precio.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
