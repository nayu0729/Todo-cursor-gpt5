import React from 'react';
import { Chip } from '../../../components/ui/Chip';
import type { FilterType } from '../types';

type Props = {
  value: FilterType;
  onChange: (f: FilterType) => void;
};

export const TodoFilter: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }} role="tablist" aria-label="フィルタ">
      <Chip selected={value === 'all'} onClick={() => onChange('all')} aria-pressed={value === 'all'}>
        すべて
      </Chip>
      <Chip selected={value === 'active'} onClick={() => onChange('active')} aria-pressed={value === 'active'}>
        未完了
      </Chip>
      <Chip selected={value === 'completed'} onClick={() => onChange('completed')} aria-pressed={value === 'completed'}>
        完了
      </Chip>
    </div>
  );
};

export default TodoFilter;

