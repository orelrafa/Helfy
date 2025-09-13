import ProductCard from './ProductCard';

function ProductGrid({ products, productsData, onToggleStockStatus }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          productsData={productsData}
          onToggleStockStatus={onToggleStockStatus}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
