import { DB } from '../data-providers/Server';

export async function loader() {
  const response = await DB.getQuestions();
  return response;
}
