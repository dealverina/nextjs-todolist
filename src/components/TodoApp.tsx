'use client';

import { useEffect } from 'react';
import { useTodos } from '@/hooks/useTodos';
import TodoHeader from './TodoHeader';
import TodoInput from './TodoInput';
import TodoFilter from './TodoFilter';
import TodoList from './TodoList';
import KeyboardHelp from './KeyboardHelp';

export default function TodoApp() {
  const {
    todos,
    stats,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle shortcuts if not typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'k':
            e.preventDefault();
            // Focus search input
            const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
            searchInput?.focus();
            break;
          case 'd':
            e.preventDefault();
            clearCompleted();
            break;
        }
      } else {
        switch (e.key) {
          case '1':
            e.preventDefault();
            setFilter('all');
            break;
          case '2':
            e.preventDefault();
            setFilter('active');
            break;
          case '3':
            e.preventDefault();
            setFilter('completed');
            break;
          case 's':
            e.preventDefault();
            // Cycle through sort options
            const sortOptions = ['created', 'priority', 'dueDate', 'title'] as const;
            const currentIndex = sortOptions.indexOf(sortBy);
            const nextIndex = (currentIndex + 1) % sortOptions.length;
            setSortBy(sortOptions[nextIndex]);
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [setFilter, setSortBy, sortBy, clearCompleted]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <TodoHeader 
        totalTodos={stats.total}
        completedTodos={stats.completed}
        pendingTodos={stats.pending}
        overdueTodos={stats.overdue}
      />
      
      <div className="max-w-2xl mx-auto">
        <TodoInput onAddTodo={addTodo} />
        
        <TodoFilter 
          currentFilter={filter}
          onFilterChange={setFilter}
          currentSort={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          stats={stats}
          onClearCompleted={clearCompleted}
        />
        
        <TodoList 
          todos={todos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onUpdateTodo={updateTodo}
        />
      </div>
      
      <KeyboardHelp />
    </div>
  );
}