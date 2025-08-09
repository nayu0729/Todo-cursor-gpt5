import React from 'react';
import { Button } from '../../../components/ui/Button';
import { useTodos } from '../state/todoContext';

export const StatsBar: React.FC = () => {
  const { todos, dispatch } = useTodos();
  const activeCount = todos.filter(t => !t.completed).length;
  const hasCompleted = todos.some(t => t.completed);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
      <div aria-live="polite">{activeCount} 件の未完了</div>
      <Button variant="ghost" onClick={() => dispatch({ type: 'clearCompleted' })} disabled={!hasCompleted}>
        完了を一括削除
      </Button>
    </div>
  );
};

export default StatsBar;

