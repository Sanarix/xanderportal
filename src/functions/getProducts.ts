import { SERVER_URL } from '../constants/server';
export async function getProducts() {
  return fetch(`${SERVER_URL}/getProducts`);
}
