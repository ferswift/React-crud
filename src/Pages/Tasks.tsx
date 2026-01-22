import { useState } from "react";
import { useTasks } from "../hooks/useTasks";

export const Tasks = () => {
  const { tasks, loading, error, addTask } = useTasks();
  const [title, setTitle] = useState<string>("");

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
        {tasks.map((task) => {
          return <li key={task.id}>{task.title}</li>;
        })}
      </ul>
    </div>
  );
};
