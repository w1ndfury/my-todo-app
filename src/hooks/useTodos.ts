import { Todo } from '@/types';
import { useState } from 'react';

const TODOS_STORAGE_KEY = 'todos';

function getTodosFromLocalStorage(): Todo[] {
  if (typeof window === 'undefined') return [];
  const todos = localStorage.getItem(TODOS_STORAGE_KEY);
  return todos ? JSON.parse(todos) : [];
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(getTodosFromLocalStorage);

  function addTodo(label: string) {
    const newTodo: Todo = { id: Math.floor(Math.random() * 1000), label, completed: false };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(updatedTodos));
  }

  function updateTodo(id: string) {
    const findTodo = todos.find((todo) => todo.id === Number(id));
    if (!findTodo) return;
    const updatedTodo: Todo = { ...findTodo, completed: !findTodo.completed };
    setTodos((prev) => prev.map((todo) => (todo.id === Number(id) ? updatedTodo : todo)));
    localStorage.setItem(
      TODOS_STORAGE_KEY,
      JSON.stringify(todos.map((todo) => (todo.id === Number(id) ? updatedTodo : todo))),
    );
  }

  const deleteTodo = (id: string) => () => {
    const todoToGetDeleted = todos.filter((todo) => todo.id !== Number(id));
    setTodos(todoToGetDeleted);
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todoToGetDeleted));
  };

  function findTodoByLabel(label: string) {
    const query = label.toLowerCase();
    const allTodos = getTodosFromLocalStorage();
    const filteredTodos = allTodos.filter((todo) => todo.label.toLowerCase().includes(query));
    setTodos(filteredTodos);
  }

  return { todos, addTodo, updateTodo, deleteTodo, findTodoByLabel };
}
