import { useState } from 'react';
import { Form, redirect } from 'react-router-dom';
import { DB } from '../data-providers/Server';

function CreateIngredientsPage() {
  const [ingredientName, setIngredientName] = useState('');

  return (
    <div className="grid-container">
      <p>Create new ingredient</p>
      <Form method="post">
        <input
          id="title"
          type="text"
          name="title"
          value={ingredientName}
          onChange={(e) => setIngredientName(e.target.value)}
          placeholder="Title of the ingredient"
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

export default CreateIngredientsPage;

export async function action({ request }) {
  const formData = await request.formData();
  const title = formData.get('title');
  const response = await DB.createProduct(title, true);

  console.log(response);

  return redirect('/products');
}
