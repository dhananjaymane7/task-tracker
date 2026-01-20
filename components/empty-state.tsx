'use client';

import { CheckSquare } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function EmptyState() {
  return (
    <Card className="border-2 border-dashed">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
          <CheckSquare className="h-6 w-6 text-primary" />
        </div>
        <CardTitle>Welcome to Task Tracker</CardTitle>
        <CardDescription className="mt-2">
          Get started by creating your first task above. Your tasks will be saved automatically and persisted locally.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-muted/30 p-4">
            <p className="font-medium text-sm">Create Tasks</p>
            <p className="text-xs text-muted-foreground mt-1">Add titles and descriptions to your tasks</p>
          </div>
          <div className="rounded-lg bg-muted/30 p-4">
            <p className="font-medium text-sm">Track Progress</p>
            <p className="text-xs text-muted-foreground mt-1">Mark tasks complete and see your completion rate</p>
          </div>
          <div className="rounded-lg bg-muted/30 p-4">
            <p className="font-medium text-sm">Filter & View</p>
            <p className="text-xs text-muted-foreground mt-1">Filter by date ranges and view task history</p>
          </div>
          <div className="rounded-lg bg-muted/30 p-4">
            <p className="font-medium text-sm">Export Data</p>
            <p className="text-xs text-muted-foreground mt-1">Download tasks as CSV or PDF reports</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
