import React from 'react';
import { TextField } from '../../../components/ui/TextField';
import { useTodos } from '../state/todoContext';

export const TodoInput: React.FC = () => {
  const { dispatch } = useTodos();
  const [value, setValue] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  const submit = () => {
    const title = value.trim();
    if (!title) {
      setError('空のタスクは追加できません');
      return;
    }
    if (title.length > 100) {
      setError('100文字以内で入力してください');
      return;
    }
    dispatch({ type: 'add', title });
    setValue('');
    setError(null);
  };

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        submit();
      }}
      style={{ marginBottom: '16px' }}
    >
      <TextField
        placeholder="タスクを追加..."
        aria-label="新しいタスク"
        value={value}
        onChange={e => {
          setValue(e.currentTarget.value);
          if (error) setError(null);
        }}
        onKeyDown={e => {
          if (e.key === 'Enter') submit();
          if (e.key === 'Escape') setValue('');
        }}
        maxLength={120}
        error={error}
      />
    </form>
  );
};

export default TodoInput;

