'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/header';
import { TaskForm } from '@/components/task-form';
import { TaskList } from '@/components/task-list';
import { FilterPanel } from '@/components/filter-panel';
import { ExportPanel } from '@/components/export-panel';
import { TaskStatistics } from '@/components/task-statistics';
import { EmptyState } from '@/components/empty-state';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
}

type FilterType = 'all' | '7days' | '30days' | 'today';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [mounted, setMounted] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        setTasks(parsedTasks);
      } catch (error) {
        console.error('Failed to parse tasks:', error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  // Filter tasks based on selected filter
  useEffect(() => {
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    const sevenDays = 7 * oneDay;
    const thirtyDays = 30 * oneDay;

    let filtered = tasks;

    switch (filter) {
      case 'today':
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        filtered = tasks.filter((task) => task.createdAt >= startOfToday.getTime());
        break;
      case '7days':
        filtered = tasks.filter((task) => now - task.createdAt <= sevenDays);
        break;
      case '30days':
        filtered = tasks.filter((task) => now - task.createdAt <= thirtyDays);
        break;
      case 'all':
      default:
        filtered = tasks;
    }

    setFilteredTasks(filtered.sort((a, b) => b.createdAt - a.createdAt));
  }, [tasks, filter]);

  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTaskCompletion = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, completedAt: !task.completed ? Date.now() : undefined }
          : task
      )
    );
  };

  const clearAllTasks = () => {
    setTasks([]);
  };

  if (!mounted) {
    return <div className="min-h-screen bg-background" />;
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Statistics Section */}
        <div className="mb-8">
          <TaskStatistics allTasks={tasks} filteredTasks={filteredTasks} />
        </div>

        {/* Task Form Section */}
        <div className="mb-8">
          <TaskForm onAddTask={addTask} />
        </div>

        {/* Main Content */}
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Filters and Export */}
            <div className="space-y-6">
              <FilterPanel filter={filter} onFilterChange={setFilter} />
              <ExportPanel tasks={filteredTasks} />
              
              {/* Clear All Button */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    className="w-full gap-2"
                    disabled={tasks.length === 0}
                  >
                    <Trash2 className="h-4 w-4" />
                    Clear All History
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogTitle>Delete All Tasks</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. All your tasks and history will be permanently deleted.
                  </AlertDialogDescription>
                  <div className="flex gap-4">
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={clearAllTasks}
                      className="bg-destructive hover:bg-destructive/90"
                    >
                      Delete All
                    </AlertDialogAction>
                  </div>
                </AlertDialogContent>
              </AlertDialog>
            </div>

            {/* Tasks List */}
            <div className="lg:col-span-3">
              <TaskList
                tasks={filteredTasks}
                onToggleCompletion={toggleTaskCompletion}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
