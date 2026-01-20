'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';

type FilterType = 'all' | '7days' | '30days' | 'today';

interface FilterPanelProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export function FilterPanel({ filter, onFilterChange }: FilterPanelProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All Tasks', value: 'all' },
    { label: 'Today', value: 'today' },
    { label: 'Last 7 Days', value: '7days' },
    { label: 'Last 30 Days', value: '30days' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Filter Tasks
        </CardTitle>
        <CardDescription>View tasks by date range</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {filters.map((f) => (
            <Button
              key={f.value}
              variant={filter === f.value ? 'default' : 'outline'}
              className="w-full justify-start"
              onClick={() => onFilterChange(f.value)}
            >
              {f.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
