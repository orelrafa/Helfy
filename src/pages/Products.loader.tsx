import { DB } from '../data-providers/Server';

export async function loader() {
  const response = await DB.getAllProducts();
  return response;
}
