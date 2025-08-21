import { FilterType, SortType } from '@/types/todo';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  currentSort: SortType;
  onSortChange: (sort: SortType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  stats: {
    total: number;
    completed: number;
    pending: number;
    overdue: number;
  };
  onClearCompleted: () => void;
}

export default function TodoFilter({ 
  currentFilter, 
  onFilterChange, 
  currentSort,
  onSortChange,
  searchQuery,
  onSearchChange,
  stats,
  onClearCompleted
}: TodoFilterProps) {
  const filters: { key: FilterType; label: string; count?: number }[] = [
    { key: 'all', label: 'All', count: stats.total },
    { key: 'active', label: 'Active', count: stats.pending },
    { key: 'completed', label: 'Completed', count: stats.completed }
  ];

  const sortOptions: { key: SortType; label: string; icon: string }[] = [
    { key: 'created', label: 'Created Date', icon: '📅' },
    { key: 'priority', label: 'Priority', icon: '🎯' },
    { key: 'dueDate', label: 'Due Date', icon: '⏰' },
    { key: 'title', label: 'Title', icon: '🔤' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
      <div className="p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search todos..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-400">🔍</span>
          </div>
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter and Sort Row */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Filter Buttons */}
          <div className="flex gap-1">
            {filters.map(({ key, label, count }) => (
              <button
                key={key}
                onClick={() => onFilterChange(key)}
                className={`px-3 py-2 text-sm rounded-md transition-colors flex items-center gap-2 ${
                  currentFilter === key
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600'
                }`}
                aria-label={`Show ${label.toLowerCase()} todos`}
              >
                {label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  currentFilter === key
                    ? 'bg-blue-400 text-white'
                    : 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400'
                }`}>
                  {count}
                </span>
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
              Sort by:
            </label>
            <select
              value={currentSort}
              onChange={(e) => onSortChange(e.target.value as SortType)}
              className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              {sortOptions.map(({ key, label, icon }) => (
                <option key={key} value={key}>
                  {icon} {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Statistics and Actions */}
        <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-600">
          <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-400">
            <span><span className="font-medium text-blue-600 dark:text-blue-400">{stats.total}</span> total</span>
            <span><span className="font-medium text-yellow-600 dark:text-yellow-400">{stats.pending}</span> pending</span>
            <span><span className="font-medium text-green-600 dark:text-green-400">{stats.completed}</span> completed</span>
            {stats.overdue > 0 && (
              <span><span className="font-medium text-red-600 dark:text-red-400">{stats.overdue}</span> overdue</span>
            )}
          </div>

          {stats.completed > 0 && (
            <button
              onClick={onClearCompleted}
              className="text-xs text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 hover:underline"
            >
              Clear completed
            </button>
          )}
        </div>
      </div>
    </div>
  );
}