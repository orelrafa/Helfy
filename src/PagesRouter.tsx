import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './pages/Root.tsx';
import Products from './pages/Products.tsx';
import Home from './pages/Home.tsx';
import CreateIngredientsPage from './pages/CreateIngredient.tsx';
import CreateSalad from './pages/CreateSalad.tsx';
import Trivia from './pages/Trivia.tsx';
import { action as ingredientAction } from './pages/CreateIngredient.tsx';
import { action as createSaladAction } from './pages/CreateSalad.tsx';
import { loader as productsLoader } from './pages/Products.loader.tsx';
import { loader as triviaLoader } from './pages/Trivia.loader.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: '/',
        id: 'stock-products',
        loader: productsLoader,
        children: [
          {
            path: '/products',
            element: <Products />,
          },
          {
            path: '/create-salad',
            element: <CreateSalad />,
            action: createSaladAction,
          },
          {
            path: '/create-ingredient',
            element: <CreateIngredientsPage />,
            action: ingredientAction,
          },
        ],
      },
      {
        path: '/trivia',
        element: <Trivia />,
        loader: triviaLoader,
      },
    ],
  },
]);

const PagesRouter = () => {
  return <RouterProvider router={router} />;
};

export default PagesRouter;
