import { useState } from "react";
import { useTasks } from "../hooks/useTasks";

export const Tasks = () => {
  const { tasks, loading, error, addTask, updateTask } = useTasks();
  const [title, setTitle] = useState<string>("");
  const [editTaskId, setEditTaskId] = useState<string | null>(null);

  return (
    <div>
      <h1>Tarefas</h1>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nova tarefa"
      />

      <button onClick={() => addTask(title)} disabled={loading}>
        Add task
      </button>

      {error && <p className="text-red-700">{error}</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}
            <button
              disabled={loading}
              onClick={() => {
                if (editTaskId) {
                  updateTask(editTaskId, title);
                  setEditTaskId(null);
                } else {
                  addTask(title);
                }

                setTitle("");
              }}
            >
              {editTaskId ? "Salvar" : "Add task"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
