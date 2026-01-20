'use client';

import { Task } from '@/app/page';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Circle, Zap } from 'lucide-react';

interface TaskStatisticsProps {
  allTasks: Task[];
  filteredTasks: Task[];
}

export function TaskStatistics({ allTasks, filteredTasks }: TaskStatisticsProps) {
  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const stats = [
    {
      label: 'Total Tasks',
      value: totalTasks,
      icon: Circle,
      color: 'text-primary',
    },
    {
      label: 'Completed',
      value: completedTasks,
      icon: CheckCircle2,
      color: 'text-accent',
    },
    {
      label: 'Pending',
      value: pendingTasks,
      icon: Zap,
      color: 'text-orange-500',
    },
    {
      label: 'Completion %',
      value: `${completionRate}%`,
      icon: Circle,
      color: 'text-primary',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="task-card-animation hover:shadow-md">
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <Icon className={`h-8 w-8 ${stat.color} opacity-30`} />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
