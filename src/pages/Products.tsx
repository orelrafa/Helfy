import { useState } from 'react';
import SearchFilter from '../components/SearchFilter';
import ProductGrid from '../components/ProductsGrid';
import { useRouteLoaderData } from 'react-router-dom';
import Pagination from '../components/Pagination';
import { DB } from '../data-providers/Server.ts'; // Import your backend functions

const Products = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [productsData, setProductsData] = useState(
    useRouteLoaderData('stock-products')
  ); // Manage local state

  const filteredProducts = productsData.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const productsPerPage = 10;
  const startIndex = (page - 1) * productsPerPage;
  const currentPageProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const toggleStockStatus = async (id: number) => {
    // Optimistically update the UI
    const updatedProducts = [...productsData];
    const productIndex = updatedProducts.findIndex(
      (product) => product.id === id
    );
    if (productIndex !== -1) {
      updatedProducts[productIndex].in_stock =
        !updatedProducts[productIndex].in_stock;
      setProductsData(updatedProducts); // Update UI immediately
    }

    try {
      // Perform the backend operation

      const response = await DB.toggleProductInStock(id);

      // Re-fetch products to ensure consistency (optional)
      const allProducts = await DB.getAllProducts();
      setProductsData(allProducts);
    } catch (error) {
      console.error('Error toggling stock status:', error);
      // Revert UI change in case of an error
      if (productIndex !== -1) {
        updatedProducts[productIndex].in_stock =
          !updatedProducts[productIndex].in_stock; // Revert change
        setProductsData(updatedProducts);
      }
    }
  };

  return (
    <div className="products-page">
      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={(query: string) => {
          setSearchQuery(query);
          setPage(1);
        }}
      />
      <ProductGrid
        products={currentPageProducts}
        productsData={productsData}
        onToggleStockStatus={toggleStockStatus}
      />
      <Pagination
        currentPage={page}
        totalPages={Math.ceil(filteredProducts.length / productsPerPage)}
        onPrevious={() => setPage((prev) => Math.max(prev - 1, 1))}
        onNext={() =>
          setPage((prev) =>
            Math.min(
              prev + 1,
              Math.ceil(filteredProducts.length / productsPerPage)
            )
          )
        }
      />
    </div>
  );
};

export default Products;
