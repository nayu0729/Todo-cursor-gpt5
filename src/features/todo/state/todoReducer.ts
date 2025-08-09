import type { Todo, TodoId } from '../types';

export type TodoAction =
  | { type: 'add'; title: string }
  | { type: 'toggle'; id: TodoId }
  | { type: 'edit'; id: TodoId; title: string }
  | { type: 'remove'; id: TodoId }
  | { type: 'clearCompleted' };

function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'add': {
      const title = action.title.trim();
      if (!title || title.length > 100) return state;
      const now = Date.now();
      const todo: Todo = {
        id: generateId(),
        title,
        completed: false,
        createdAt: now,
        updatedAt: now,
      };
      return [todo, ...state];
    }
    case 'toggle': {
      return state.map(t => (t.id === action.id ? { ...t, completed: !t.completed, updatedAt: Date.now() } : t));
    }
    case 'edit': {
      const title = action.title.trim();
      if (!title || title.length > 100) return state;
      return state.map(t => (t.id === action.id ? { ...t, title, updatedAt: Date.now() } : t));
    }
    case 'remove': {
      return state.filter(t => t.id !== action.id);
    }
    case 'clearCompleted': {
      return state.filter(t => !t.completed);
    }
    default:
      return state;
  }
}

