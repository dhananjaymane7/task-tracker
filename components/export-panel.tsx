'use client';

import { Task } from '@/app/page';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, Sheet } from 'lucide-react';

interface ExportPanelProps {
  tasks: Task[];
}

export function ExportPanel({ tasks }: ExportPanelProps) {
  const exportToCSV = () => {
    if (tasks.length === 0) {
      alert('No tasks to export');
      return;
    }

    // Prepare CSV content
    const headers = ['Title', 'Description', 'Status', 'Created Date', 'Completed Date'];
    const rows = tasks.map((task) => [
      `"${task.title.replace(/"/g, '""')}"`,
      `"${task.description.replace(/"/g, '""')}"`,
      task.completed ? 'Completed' : 'Pending',
      new Date(task.createdAt).toLocaleString(),
      task.completedAt ? new Date(task.completedAt).toLocaleString() : '',
    ]);

    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');

    // Create and download file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tasks-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const exportToPDF = () => {
    if (tasks.length === 0) {
      alert('No tasks to export');
      return;
    }

    // Create a simple PDF using HTML
    let content = `
      <html>
        <head>
          <title>Task Report</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 20px;
              background-color: #f5f5f5;
            }
            h1 {
              color: #333;
              border-bottom: 2px solid #4f46e5;
              padding-bottom: 10px;
            }
            .task {
              background-color: white;
              margin: 15px 0;
              padding: 15px;
              border-left: 4px solid #4f46e5;
              border-radius: 4px;
              page-break-inside: avoid;
            }
            .task.completed {
              border-left-color: #22c55e;
            }
            .task h3 {
              margin: 0 0 8px 0;
              color: #1f2937;
              text-decoration: ${tasks[0]?.completed ? 'line-through' : 'none'};
            }
            .task p {
              margin: 8px 0;
              color: #6b7280;
              font-size: 14px;
            }
            .status {
              display: inline-block;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 12px;
              font-weight: bold;
            }
            .status.completed {
              background-color: #d1fae5;
              color: #047857;
            }
            .status.pending {
              background-color: #fef3c7;
              color: #92400e;
            }
            .meta {
              font-size: 12px;
              color: #9ca3af;
              margin-top: 10px;
            }
            .summary {
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #e5e7eb;
              color: #6b7280;
            }
          </style>
        </head>
        <body>
          <h1>Task Report</h1>
          <p>Generated: ${new Date().toLocaleString()}</p>
          <p>Total Tasks: ${tasks.length} | Completed: ${tasks.filter((t) => t.completed).length} | Pending: ${tasks.filter((t) => !t.completed).length}</p>
    `;

    tasks.forEach((task) => {
      const isCompleted = task.completed;
      content += `
        <div class="task ${isCompleted ? 'completed' : ''}">
          <h3>${task.title}</h3>
          <p>${task.description || '(No description)'}</p>
          <span class="status ${isCompleted ? 'completed' : 'pending'}">
            ${isCompleted ? 'Completed' : 'Pending'}
          </span>
          <div class="meta">
            <p>Created: ${new Date(task.createdAt).toLocaleString()}</p>
            ${task.completedAt ? `<p>Completed: ${new Date(task.completedAt).toLocaleString()}</p>` : ''}
          </div>
        </div>
      `;
    });

    content += `
          <div class="summary">
            <h3>Summary</h3>
            <p>Completed Tasks: ${tasks.filter((t) => t.completed).length} (${Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100)}%)</p>
            <p>Pending Tasks: ${tasks.filter((t) => !t.completed).length}</p>
          </div>
        </body>
      </html>
    `;

    // Open print dialog
    const printWindow = window.open('', '', 'width=800,height=600');
    if (printWindow) {
      printWindow.document.write(content);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Export Tasks
        </CardTitle>
        <CardDescription>Download your tasks as CSV or PDF</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button
          onClick={exportToCSV}
          variant="outline"
          className="w-full justify-start gap-2 bg-transparent"
          disabled={tasks.length === 0}
        >
          <Sheet className="h-4 w-4" />
          Export as Excel (CSV)
        </Button>
        <Button
          onClick={exportToPDF}
          variant="outline"
          className="w-full justify-start gap-2 bg-transparent"
          disabled={tasks.length === 0}
        >
          <FileText className="h-4 w-4" />
          Export as PDF
        </Button>
      </CardContent>
    </Card>
  );
}
