import React from 'react';
import type { Todo } from '../types';
import { todoReducer, type TodoAction } from './todoReducer';
import { loadTodos, saveTodos } from '../storage';

type TodoContextValue = {
  todos: Todo[];
  dispatch: React.Dispatch<TodoAction>;
};

const TodoContext = React.createContext<TodoContextValue | undefined>(undefined);

export const TodoProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [todos, dispatch] = React.useReducer(todoReducer, [], () => loadTodos());

  React.useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const value = React.useMemo(() => ({ todos, dispatch }), [todos]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export function useTodos() {
  const ctx = React.useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be used within TodoProvider');
  return ctx;
}

