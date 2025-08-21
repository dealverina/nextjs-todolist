# Todo Application Implementation Guide

## Project Overview
This guide outlines the implementation of a todo application using Next.js, React, and TypeScript.

## Implementation Steps

### 1. Data Structure
```typescript
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### 2. State Management
Use React's useState for local state management:
- `todos: Todo[]` - Array of all todos
- `filter: 'all' | 'active' | 'completed'` - Current filter view

### 3. Core Components

#### TodoApp (Main Container)
- Manages global todo state
- Handles add, toggle, delete, and filter operations
- Location: `src/components/TodoApp.tsx`

#### TodoInput
- Input field for adding new todos
- Submit on Enter key or button click
- Location: `src/components/TodoInput.tsx`

#### TodoList
- Renders filtered list of todos
- Passes down toggle and delete handlers
- Location: `src/components/TodoList.tsx`

#### TodoItem
- Individual todo item display
- Toggle completion status
- Delete functionality
- Location: `src/components/TodoItem.tsx`

#### TodoFilter
- Filter buttons (All, Active, Completed)
- Highlight current filter
- Location: `src/components/TodoFilter.tsx`

### 4. Key Features

#### Add Todo
```typescript
const addTodo = (text: string) => {
  const newTodo: Todo = {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  setTodos(prev => [...prev, newTodo]);
};
```

#### Toggle Todo
```typescript
const toggleTodo = (id: string) => {
  setTodos(prev => prev.map(todo => 
    todo.id === id 
      ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
      : todo
  ));
};
```

#### Delete Todo
```typescript
const deleteTodo = (id: string) => {
  setTodos(prev => prev.filter(todo => todo.id !== id));
};
```

#### Filter Todos
```typescript
const getFilteredTodos = () => {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    default:
      return todos;
  }
};
```

### 5. Styling Approach
- Use CSS Modules or Tailwind CSS
- Responsive design for mobile and desktop
- Clean, minimal interface
- Clear visual states for completed items

### 6. File Structure
```
src/
  components/
    TodoApp.tsx
    TodoInput.tsx
    TodoList.tsx
    TodoItem.tsx
    TodoFilter.tsx
  types/
    todo.ts
  app/
    page.tsx (integrate TodoApp)
```

### 7. Testing Considerations
- Unit tests for component logic
- Integration tests for todo operations
- Accessibility testing
- Cross-browser compatibility

### 8. Future Enhancements
- Local storage persistence
- Edit todo functionality
- Drag and drop reordering
- Categories/tags
- Due dates
- Search functionality

## Implementation Priority
1. Basic todo CRUD operations
2. Filtering functionality
3. Styling and responsive design
4. Local storage
5. Additional features