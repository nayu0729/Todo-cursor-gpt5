import React from 'react';
import { useTodos } from '../state/todoContext';
import { TodoItem } from './TodoItem';
import type { FilterType } from '../types';

type Props = { filter: FilterType };

export const TodoList: React.FC<Props> = ({ filter }) => {
  const { todos } = useTodos();

  const filtered = React.useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(t => !t.completed);
      case 'completed':
        return todos.filter(t => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  if (filtered.length === 0) {
    return (
      <div style={{ padding: '12px 4px', color: 'var(--color-text-muted)' }}>
        まだタスクがありません。上の入力欄から追加してください。
      </div>
    );
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {filtered.map(todo => (
        <li key={todo.id}>
          <TodoItem todo={todo} />
        </li>
      ))}
    </ul>
  );
};

export default TodoList;

