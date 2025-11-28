import styles from './TodosList.module.css';
import type { Todo } from '@/types';
import { Todo as TodoItem } from '../Todo/Todo';

type TodosListProps = {
  todos: Todo[];
  updateTodo: (id: string) => void;
  deleteTodo: (id: string) => () => void;
};

export function TodosList(props: TodosListProps) {
  const { todos, updateTodo, deleteTodo } = props;
  return (
    <ul className={styles.todosList}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} updateTodo={updateTodo} deleteTodo={deleteTodo} />
      ))}
    </ul>
  );
}
