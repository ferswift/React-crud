# 📝 Task Manager (CRUD)

Projeto de gerenciamento de tarefas desenvolvido em **React + TypeScript**, com um **CRUD completo** (Create, Read, Update, Delete) consumindo uma API fake com **json-server**.

O foco do projeto é praticar:
- Arquitetura frontend (services, hooks e components)
- Consumo de API REST
- Gerenciamento de estado com React Hooks
- Boas práticas de código e organização
- Estilização com Tailwind CSS

---

## 🚀 Funcionalidades

- ✅ Listar tarefas (GET)
- ➕ Criar nova tarefa (POST)
- ✏️ Editar tarefa existente (PATCH)
- 🗑️ Deletar tarefa (DELETE)
- ⏳ Estados de loading
- ❌ Tratamento de erros
- 🎨 Interface estilizada com Tailwind CSS

---

## 🧠 Aprendizados principais

Durante o desenvolvimento deste projeto, foram abordados conceitos importantes como:

- Separação de responsabilidades (Service → Hook → Component)
- Diferença entre **PUT** e **PATCH**
- Persistência de dados com `json-server`
- Importância da consistência de tipos (number vs string)
- Sincronização entre estado local e backend
- Boas práticas para CRUDs no frontend

---

## 🛠️ Tecnologias utilizadas

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **json-server**
- **Fetch API**

---

## 📂 Estrutura do projeto
src/
├─ components/
│ └─ Tasks.tsx
├─ hooks/
│ └─ useTasks.ts
├─ services/
│ └─ tasksService.ts
├─ types/
│ └─ Task.ts
└─ App.tsx
