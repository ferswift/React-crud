import type { Task } from "../types/Task";

const BASE_URL = "http://localhost:5000/tasks";

// GET
export async function getTasks(): Promise<Task[]> {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Erro ao buscar tarefas.");
  }

  return response.json();
}

// POST
export async function createTask(title: string): Promise<Task> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      completed: false,
    }),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar tarefa.");
  }

  return response.json();
}

// PUT
export async function updateTaskService(
  id: string,
  title: string,
): Promise<Task> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      completed: false,
    }),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar tarefa.");
  }

  return response.json();
}
