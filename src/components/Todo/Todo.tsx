import type { Todo } from '@/types';
import styles from './Todo.module.css';
import { Trash2 } from 'lucide-react';

type TodoProps = {
  todo: Todo;
  updateTodo: (id: string) => void;
  deleteTodo: (id: string) => () => void;
};

export function Todo(props: TodoProps) {
  const { todo, updateTodo, deleteTodo } = props;
  return (
    <li className={styles.todoItem}>
      <div className={styles.todoItemLeft}>
        <input
          value={todo.id}
          type="checkbox"
          className={styles.todoCheckbox}
          checked={todo.completed}
          onChange={(e) => updateTodo(e.target.value)}
        />
        <span className={todo.completed ? styles.completedItem : styles.incompletedItem}>
          {todo.label}
        </span>
      </div>
      <div className={styles.todoItemRight}>
        <button className={styles.deleteButton} onClick={deleteTodo(String(todo.id))}>
          <Trash2 className={styles.deleteIcon} />
        </button>
      </div>
    </li>
  );
}
