import type { User } from "../types/User";

// Define a URL base para o serviço de usuários
const BASE_URL = "http://localhost:5000/users";

export const getUsers = async (): Promise<User[]> => {
  // Faz uma requisição para buscar os usuários
  const response = await fetch(BASE_URL);

  // Verifica se a resposta foi bem-sucedida
  if (!response.ok) {
    // Em caso de falha, lança um erro
    throw new Error("Failed to Fetch Users");
  }
  // Retorna os dados dos usuários em formato JSON
  return response.json();
};
