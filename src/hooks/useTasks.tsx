import { useEffect, useState } from "react";
import type { Task } from "../types/Task";
import {
  getTasks,
  createTask,
  updateTaskService,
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
  const updateTask = async (id: string, title: string) => {
    if (!title.trim()) return;

    try {
      setLoading(true);

      const updatedTask = await updateTaskService(id, title);

      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === Number(id) ? updatedTask : task)),
      );

      console.log("PUT retornou:", updatedTask);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return { tasks, loading, error, addTask, updateTask };
};
