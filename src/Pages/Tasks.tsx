import { useState } from "react";
import { useTasks } from "../hooks/useTasks";

export const Tasks = () => {
  const { tasks, loading, error, addTask, updateTask, deleteTask } = useTasks();
  const [title, setTitle] = useState("");
  const [editTaskId, setEditTaskId] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!title.trim()) return;

    if (editTaskId) {
      updateTask(Number(editTaskId), title);
      setEditTaskId(null);
    } else {
      addTask(title);
    }

    setTitle("");
  };

  const handleDelete = (id: string) => {
    deleteTask(Number(id));

    // se estiver deletando a task que está em edição
    if (editTaskId === id) {
      setEditTaskId(null);
      setTitle("");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-zinc-800 rounded-xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold text-white mb-4 text-center">
          📝 Tarefas
        </h1>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Digite a tarefa..."
          className="w-full px-4 py-2 rounded-md bg-zinc-700 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
        />

        <button
          disabled={loading}
          onClick={handleSubmit}
          className={`w-full py-2 rounded-md font-semibold transition 
            ${
              editTaskId
                ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }
            disabled:opacity-50`}
        >
          {editTaskId ? "Salvar alteração" : "Adicionar tarefa"}
        </button>

        {error && (
          <p className="text-red-400 text-sm mt-2 text-center">{error}</p>
        )}

        <ul className="mt-6 space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-zinc-700 px-4 py-2 rounded-md"
            >
              <span className="text-white">{task.title}</span>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setTitle(task.title);
                    setEditTaskId(task.id.toString());
                  }}
                  className="px-3 py-1 text-sm rounded-md bg-yellow-400 hover:bg-yellow-500 text-black"
                >
                  Editar
                </button>

                <button
                  onClick={() => handleDelete(task.id.toString())}
                  disabled={loading}
                  className="px-3 py-1 text-sm rounded-md bg-red-500 hover:bg-red-600 text-white disabled:opacity-50"
                >
                  Deletar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
