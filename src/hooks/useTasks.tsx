import { useEffect, useState } from "react";
import type { Task } from "../types/Task";
import {
  getTasks,
  createTask,
  updateTaskService,
  deleteTaskService,
} from "../services/tasksService";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // GET (carrega do backend)
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const data = await getTasks();
        setTasks(data);
        console.log("GET tasks:", data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // POST (salva no backend)
  const addTask = async (title: string) => {
    if (!title.trim()) return;

    try {
      setLoading(true);
      const newTask = await createTask(title);

      setTasks((prev) => [...prev, newTask]);
      console.log("POST retornou:", newTask);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  // PUT (atualiza no backend) - Implementar conforme necessário
  const updateTask = async (id: number, title: string) => {
    if (!title.trim()) return;

    try {
      setLoading(true);
      const updatedTask = await updateTaskService(id, title);

      setTasks((prev) =>
        prev.map((task) => (task.id === id ? updatedTask : task)),
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  // DELETE (remove do backend) - Implementar conforme necessário
  const deleteTask = async (id: number) => {
    try {
      setLoading(true);
      await deleteTaskService(id);

      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };
  return { tasks, loading, error, addTask, updateTask, deleteTask };
};
