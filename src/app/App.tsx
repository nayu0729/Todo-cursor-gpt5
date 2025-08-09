import React from 'react';
import ThemeProvider from './providers/ThemeProvider';
import { TodoProvider } from '../features/todo/state/todoContext';
import { TodoInput } from '../features/todo/components/TodoInput';
import { TodoFilter } from '../features/todo/components/TodoFilter';
import { TodoList } from '../features/todo/components/TodoList';
import { StatsBar } from '../features/todo/components/StatsBar';
import { Card } from '../components/ui/Card';
import styles from './App.module.css';
import type { FilterType } from '../features/todo/types';

export default function App() {
  const [filter, setFilter] = React.useState<FilterType>('all');

  return (
    <ThemeProvider>
      <TodoProvider>
        <div className={styles.appShell}>
          <header className={styles.header}>
            <h1 className={styles.title}>Todo</h1>
          </header>
          <main className={styles.main}>
            <Card>
              <TodoInput />
              <TodoFilter value={filter} onChange={setFilter} />
              <TodoList filter={filter} />
              <StatsBar />
            </Card>
          </main>
        </div>
      </TodoProvider>
    </ThemeProvider>
  );
}

