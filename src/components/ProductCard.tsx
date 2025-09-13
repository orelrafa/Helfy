import { IoExtensionPuzzle } from 'react-icons/io5';

function ProductCard({ product, productsData, onToggleStockStatus }) {
  // console.log(product, productsData);

  return (
    <div className={`product-card ${!product.in_stock ? 'out-of-stock' : ''}`}>
      <div className="product-title-tooltip">
        <p>{product.title}</p>
        {product.ingredients.length !== 0 && (
          <div className="salad-icon-container">
            <IoExtensionPuzzle size={20} color="#009985" />
            <div className="ingredient-tooltip">
              <ul>
                {product.ingredients.map((ingredient, index) => {
                  const ingredientProduct = productsData.find(
                    (dataProduct) => dataProduct.id === ingredient.product_id
                  );

                  return (
                    <li key={index}>
                      {ingredient.quantity} x{' '}
                      {ingredientProduct?.title || 'Unknown Product'}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </div>
      <button
        className={`stock-toggle-btn ${
          !product.in_stock ? 'out-of-stock-btn' : ''
        }`}
        onClick={() => onToggleStockStatus(product.id)}
      >
        {product.in_stock ? 'Toggle in stock' : 'Toggle out of stock'}
      </button>
    </div>
  );
}

export default ProductCard;
