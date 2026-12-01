// src/services/api.js
const BASE_URL = 'http://localhost:3000';

export async function getProducts(params = '') {
  const response = await fetch(`${BASE_URL}/v1/product/search${params}`);
  if (!response.ok) throw new Error('Erro ao buscar produtos');
  return response.json();
}

export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/v1/product/${id}`);
  if (!response.ok) throw new Error('Erro ao buscar detalhes do produto');
  return response.json();
}

export async function getCategories() {
  const response = await fetch(`${BASE_URL}/v1/category/search`);
  if (!response.ok) throw new Error('Erro ao buscar categorias');
  return response.json();
}
// src/services/api.js (adicione no final)

export async function registerUser(userData) {
  const response = await fetch(`${BASE_URL}/v1/user`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Erro ao cadastrar usuário');
  }
  return data;
}

export async function loginUser(credentials) {
  const response = await fetch(`${BASE_URL}/v1/user/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'E-mail ou senha inválidos');
  }
  return data; // Retorna { token: "..." }
}
