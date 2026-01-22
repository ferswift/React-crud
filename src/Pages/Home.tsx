import { useUsers } from "../hooks/useUsers";

export const Home = () => {
  const { users, loading, error } = useUsers();

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Erro: {error}</p>;

  return (
    <div>
      <h1>Usuários</h1>

      {users.length === 0 && <p>Nenhum usuário encontrado</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};
