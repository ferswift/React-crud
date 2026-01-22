import { useEffect, useState } from "react";
import type { User } from "../types/User";
import { getUsers } from "../services/userService";

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Função para buscar os usuários
    const fetchUsers = async () => {
      try {
        // Inicia o carregamento
        setLoading(true);
        setError(null);
        // Chama o serviço para buscar os usuários
        const data = await getUsers();
        // Atualiza o estado com os usuários buscados
        setUsers(data);
      } catch (error) {
        // Em caso de erro, atualiza o estado de erro
        setError((error as Error).message);
      } finally {
        // Finaliza o carregamento
        setLoading(false);
      }
    };
    // Chama a função para buscar os usuários ao montar o hook
    fetchUsers();
  }, []);
  // Retorna os estados de usuários, carregamento e erro
  return { users, loading, error };
};
