'use client';

import { Task } from '@/app/page';
import { TaskCard } from '@/components/task-card';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Circle } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onToggleCompletion: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

export function TaskList({
  tasks,
  onToggleCompletion,
  onDelete,
  onUpdate,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Circle className="h-12 w-12 text-muted-foreground/30" />
          <p className="mt-4 text-lg font-medium text-muted-foreground">
            No tasks found
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Create a new task or adjust your filters to see tasks
          </p>
        </CardContent>
      </Card>
    );
  }

  // Separate completed and pending tasks
  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="space-y-4">
      {/* Pending Tasks */}
      {pendingTasks.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-2">
            <Circle className="h-5 w-5 text-primary" />
            <h2 className="text-sm font-semibold text-muted-foreground">
              Pending Tasks ({pendingTasks.length})
            </h2>
          </div>
          {pendingTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleCompletion={onToggleCompletion}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}

      {/* Divider */}
      {pendingTasks.length > 0 && completedTasks.length > 0 && (
        <div className="border-t border-border" />
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-2">
            <CheckCircle2 className="h-5 w-5 text-accent" />
            <h2 className="text-sm font-semibold text-muted-foreground">
              Completed Tasks ({completedTasks.length})
            </h2>
          </div>
          {completedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleCompletion={onToggleCompletion}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
