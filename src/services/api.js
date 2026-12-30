import axios from 'axios';
export const http = axios.create({ timeout: 9000, headers: { Accept: 'application/json' } });
export async function fetchRemoteProducts() {
  const { data } = await http.get('https://fakestoreapi.com/products');
  return Array.isArray(data) ? data : [];
}