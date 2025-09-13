import { products } from '../mock-data/products';
import { questions } from '../mock-data/questions';

let UNIQUE_ID = 2000;

const getDeepCopy = (obj: any) => JSON.parse(JSON.stringify(obj));

export interface Ingredient {
  product_id: number;
  quantity: number;
}
export interface Product {
  id: number;
  title: string;
  in_stock: boolean;
  ingredients: Ingredient[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

const getAllProducts = async (): Promise<Product[]> => {
  //DO NOT EDIT THIS FUNCTION
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getDeepCopy(products));
    }, 1000);
  });
};

const getProductById = async (id: number): Promise<Product | undefined> => {
  // DO NOT EDIT THIS FUNCTION
  const product = products.find((product) => product.id === id);

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getDeepCopy(product));
    }, 1000);
  });
};

const createProduct = async (
  title: string,
  in_stock: boolean,
  ingredients: Ingredient[] = []
): Promise<Product> => {
  UNIQUE_ID += 1;

  const newProduct: Product = {
    id: UNIQUE_ID,
    title,
    in_stock,
    ingredients,
  };

  products.push(newProduct);

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getDeepCopy(newProduct));
    }, 1000);
  });
};

const toggleProductInStock = async (id: number) => {
  // your implementation here
  // Performance is horrible but my brain is fried.
  // Find the product by ID
  const product = products.find((p) => p.id === id);
  if (!product) {
    throw new Error(`Product with id ${id} not found.`);
  }

  //   console.log('Inside toggle in DB');
  //   console.log(id);
  //   console.log(product);
  // Toggle the in_stock status of the product
  product.in_stock = !product.in_stock;

  if (!product.in_stock) {
    // If toggling off, update salads that depend on this ingredient
    // console.log('product is now not in stock!');
    products.forEach((p) => {
      if (p.ingredients.some((ingredient) => ingredient.product_id === id)) {
        p.in_stock = false;
        // console.log(`updating salad ${p.title} to not be in stock`);
      }
    });
  } else {
    // If toggling on, check salads and restore their stock status if all ingredients are in stock
    products.forEach((p) => {
      if (p.ingredients.length > 0) {
        const allIngredientsInStock = p.ingredients.every((ingredient) => {
          const ingredientProduct = products.find(
            (prod) => prod.id === ingredient.product_id
          );
          return ingredientProduct?.in_stock;
        });

        if (allIngredientsInStock) {
          p.in_stock = true;
        }
      }
    });
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 1000);
  });
};

const getQuestions = async (): Promise<Question[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(questions);
    }, 1000);
  });
};

export const DB = {
  getAllProducts,
  getProductById,
  getQuestions,
  createProduct,
  toggleProductInStock,
};
