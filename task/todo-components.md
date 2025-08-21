# Todo Components Architecture

## Component Hierarchy
```
TodoApp (page.tsx)
├── TodoHeader
│   ├── AppTitle
│   └── TodoStats
├── AddTodo
│   ├── TodoInput
│   └── PrioritySelector
├── TodoFilters
│   ├── FilterButtons
│   ├── SortSelector
│   └── SearchInput
└── TodoList
    └── TodoItem[]
        ├── TodoContent
        ├── TodoActions
        └── TodoMeta
```

## Component Specifications

### TodoApp (Main Container)
**Purpose**: Main application container and state management
**Props**: None
**State**: 
- todos: Todo[]
- filter: FilterType
- sortBy: SortType
- searchQuery: string

### TodoHeader
**Purpose**: App branding and summary statistics
**Props**: 
- totalTodos: number
- completedTodos: number
- pendingTodos: number

### AddTodo
**Purpose**: Form for creating new todos
**Props**: 
- onAddTodo: (todo: CreateTodoInput) => void
**State**:
- title: string
- description: string
- priority: Priority
- dueDate: Date | null

### TodoFilters  
**Purpose**: Controls for filtering, sorting, and searching
**Props**:
- currentFilter: FilterType
- currentSort: SortType
- searchQuery: string
- onFilterChange: (filter: FilterType) => void
- onSortChange: (sort: SortType) => void
- onSearchChange: (query: string) => void

### TodoList
**Purpose**: Container for todo items with empty state
**Props**:
- todos: Todo[]
- onToggleTodo: (id: string) => void
- onDeleteTodo: (id: string) => void
- onEditTodo: (id: string, updates: UpdateTodoInput) => void

### TodoItem
**Purpose**: Individual todo item with all interactions
**Props**:
- todo: Todo
- onToggle: (id: string) => void
- onDelete: (id: string) => void
- onEdit: (id: string, updates: UpdateTodoInput) => void
**State**:
- isEditing: boolean
- editTitle: string
- editDescription: string

## Styling Guidelines

### Design System
- Use Tailwind CSS classes consistently
- Define color scheme for priority levels:
  - High: red-500
  - Medium: yellow-500  
  - Low: green-500
- Consistent spacing using Tailwind spacing scale
- Use Inter/Geist fonts for readability

### Component Styling
- **TodoItem**: Card-like appearance with hover effects
- **Completed todos**: Reduced opacity, strikethrough text
- **Priority indicators**: Colored left border or icon
- **Due dates**: Color coding based on urgency
- **Interactive elements**: Clear hover/focus states

### Responsive Design
- Mobile-first approach
- Stack filters vertically on mobile
- Adjust todo item layout for small screens
- Ensure touch targets are at least 44px

## Accessibility Considerations

### ARIA Labels
- Todo checkboxes: "Mark [todo title] as complete"
- Delete buttons: "Delete [todo title]"
- Edit buttons: "Edit [todo title]"
- Filter buttons: Current state (e.g., "Currently showing all todos")

### Keyboard Navigation
- Tab order: Add todo → filters → todo items
- Enter key: Submit forms, toggle todos
- Escape key: Cancel editing, close modals
- Arrow keys: Navigate between todos

### Screen Reader Support
- Announce todo count changes
- Announce when todos are added/removed/completed
- Provide context for todo metadata (priority, due date)

## State Management Strategy

### Local State (useState)
- Component-specific UI state (isEditing, form inputs)
- Temporary state that doesn't need persistence

### Custom Hooks (useTodos)
- Todo CRUD operations
- Filtering and sorting logic
- LocalStorage integration
- Derived state (completed count, etc.)

### Performance Optimizations
- React.memo for TodoItem to prevent unnecessary re-renders
- useCallback for event handlers passed to children
- useMemo for expensive filtering/sorting operations
- Consider useTransition for search input (React 18)