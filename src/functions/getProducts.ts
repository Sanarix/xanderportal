import { SERVER_URL } from '../constants/server';
export async function getProductsNames() {
  return fetch(`${SERVER_URL}/productsNames`);
}
