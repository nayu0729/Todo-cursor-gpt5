import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import { IconButton } from '../../../components/ui/IconButton';
import { TextField } from '../../../components/ui/TextField';
import { useTodos } from '../state/todoContext';
import type { Todo } from '../types';

type Props = { todo: Todo };

export const TodoItem: React.FC<Props> = ({ todo }) => {
  const { dispatch } = useTodos();
  const [editing, setEditing] = React.useState(false);
  const [title, setTitle] = React.useState(todo.title);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const submitEdit = () => {
    const trimmed = title.trim();
    if (!trimmed || trimmed.length > 100) {
      setTitle(todo.title);
    } else if (trimmed !== todo.title) {
      dispatch({ type: 'edit', id: todo.id, title: trimmed });
    }
    setEditing(false);
  };

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Checkbox
        aria-label={`タスク「${todo.title}」を${todo.completed ? '未完了に' : '完了に'}切り替え`}
        checked={todo.completed}
        onChange={() => dispatch({ type: 'toggle', id: todo.id })}
      />
      {editing ? (
        <form
          onSubmit={e => {
            e.preventDefault();
            submitEdit();
          }}
          style={{ flex: 1 }}
        >
          <TextField
            ref={inputRef}
            value={title}
            onChange={e => setTitle(e.currentTarget.value)}
            onKeyDown={e => {
              if (e.key === 'Escape') {
                setTitle(todo.title);
                setEditing(false);
              }
            }}
          />
        </form>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => setEditing(true)}
          onKeyDown={e => {
            if (e.key === 'Enter') setEditing(true);
          }}
          style={{ flex: 1, cursor: 'text', textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? 'var(--color-text-muted)' : 'inherit' }}
          aria-label={`${todo.title} を編集`}
        >
          {todo.title}
        </div>
      )}
      <IconButton aria-label={`${todo.title} を削除`} onClick={() => dispatch({ type: 'remove', id: todo.id })}>
        🗑
      </IconButton>
    </div>
  );
};

export default TodoItem;

