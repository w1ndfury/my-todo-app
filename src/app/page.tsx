'use client';
import { useEffect, useState, KeyboardEvent, useEffectEvent } from 'react';
import styles from './page.module.css';
import { useTodos } from '@/hooks/useTodos';
import { TodosList } from '@/components';

export default function Home() {
  const { todos, addTodo, updateTodo, deleteTodo, findTodoByLabel } = useTodos();

  const [domLoaded, setDomLoaded] = useState(false);
  const [label, setLabel] = useState('');

  const loaded = useEffectEvent(() => {
    setDomLoaded(true);
  });

  useEffect(() => {
    loaded();
  }, []);

  const handleKeyboardEvent = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.code === 'Enter') {
      const label = event.currentTarget.value;
      addTodo(label);
      setLabel('');
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        {!domLoaded ? (
          <span>Loading...</span>
        ) : (
          <section className={styles.pageSection}>
            <section className={styles.headerSection}>
              <h1 className={styles.title}>My Todo App</h1>
              <input
                id="search-todo-input"
                className={styles.searchTodoInput}
                placeholder="Search a todo"
                onChange={(e) => findTodoByLabel(e.target.value)}
              ></input>
            </section>
            <div className={styles.temporaryTodoItemContainer}>
              <div className={styles.temporaryTodoItem}>
                <span>
                  <i>{label}</i>
                </span>
              </div>
            </div>
            <section className={styles.todosContainer}>
              <TodosList todos={todos} updateTodo={updateTodo} deleteTodo={deleteTodo} />
            </section>

            <input
              id="add-todo-input"
              placeholder="+ Add a new todo"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              onKeyDown={handleKeyboardEvent}
              className={styles.addTodoInput}
            ></input>
          </section>
        )}
      </main>
    </div>
  );
}
