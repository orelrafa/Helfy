import { Form, redirect, useRouteLoaderData } from 'react-router-dom';
import { useState } from 'react';
import { DB } from '../data-providers/Server';

function CreateSalad() {
  const [selected, setSelected] = useState([]);
  const [saladName, setSaladName] = useState('');

  const productsData = useRouteLoaderData('stock-products');

  const ingredients = productsData.filter(
    (product) => product.ingredients.length === 0
  );

  const toggleIngredient = (ingredient) => {
    setSelected((prevSelected) =>
      prevSelected.includes(ingredient.id)
        ? prevSelected.filter((id) => id !== ingredient.id)
        : [...prevSelected, ingredient.id]
    );
  };

  return (
    <div className="grid-container">
      <p>Create new salad</p>
      <div className="grid">
        {ingredients.map((ingredient) => (
          <button
            type="button"
            key={ingredient.id}
            className={`ingredient-button ${
              selected.includes(ingredient.id) ? 'toggled' : ''
            }`}
            onClick={() => toggleIngredient(ingredient)}
          >
            {ingredient.title}
          </button>
        ))}
      </div>
      <Form method="post" action="/create-salad">
        <input type="hidden" name="selected" value={JSON.stringify(selected)} />
        <input
          id="title"
          type="text"
          name="saladName"
          value={saladName}
          onChange={(e) => setSaladName(e.target.value)}
          placeholder="Name your salad..."
          className="name-input"
          required
        />
        <br />
        <button type="submit" className="submit-button">
          Submit
        </button>
      </Form>
    </div>
  );
}

export default CreateSalad;

export const action = async ({ request }) => {
  const formData = await request.formData();

  const selected = JSON.parse(formData.get('selected'));
  const saladName = formData.get('saladName');

  const ingredientsArray = selected.map((id) => ({
    product_id: id,
    quantity: 1,
  }));

  const newSalad = await DB.createProduct(saladName, true, ingredientsArray);

  console.log('New Salad Created:', newSalad);

  return redirect('/products');
};
