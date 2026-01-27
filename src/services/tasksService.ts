import type { Task } from "../types/Task";

const BASE_URL = "http://localhost:5000/tasks";

// GET
export async function getTasks(): Promise<Task[]> {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Erro ao buscar tarefas.");
  return response.json();
}

// POST
export async function createTask(title: string): Promise<Task> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false }),
  });

  if (!response.ok) throw new Error("Erro ao criar tarefa.");
  return response.json();
}

// PATCH
export async function updateTaskService(
  id: number,
  title: string,
): Promise<Task> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) throw new Error("Erro ao atualizar tarefa.");
  return response.json();
}

// DELETE
export async function deleteTaskService(id: number) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Erro ao deletar tarefa");
}
