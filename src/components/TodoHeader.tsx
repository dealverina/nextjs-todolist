interface TodoHeaderProps {
  totalTodos: number;
  completedTodos: number;
  pendingTodos: number;
  overdueTodos: number;
}

export default function TodoHeader({ 
  totalTodos, 
  completedTodos, 
  pendingTodos, 
  overdueTodos 
}: TodoHeaderProps) {
  return (
    <div className="text-center mb-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">
        Todo Master
      </h1>
      
      <div className="flex justify-center gap-6 text-sm">
        <div className="text-gray-600 dark:text-gray-400">
          <span className="font-medium text-blue-600 dark:text-blue-400">
            {totalTodos}
          </span> total
        </div>
        
        <div className="text-gray-600 dark:text-gray-400">
          <span className="font-medium text-green-600 dark:text-green-400">
            {completedTodos}
          </span> completed
        </div>
        
        <div className="text-gray-600 dark:text-gray-400">
          <span className="font-medium text-yellow-600 dark:text-yellow-400">
            {pendingTodos}
          </span> pending
        </div>
        
        {overdueTodos > 0 && (
          <div className="text-gray-600 dark:text-gray-400">
            <span className="font-medium text-red-600 dark:text-red-400">
              {overdueTodos}
            </span> overdue
          </div>
        )}
      </div>
    </div>
  );
}