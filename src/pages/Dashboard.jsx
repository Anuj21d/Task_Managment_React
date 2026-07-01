import React from 'react';
import { StatCard } from '../components/StatCard';
import { TaskCard } from '../components/TaskCard';
import { Button } from '../components/Button';
import { Calendar, Plus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const { user, tasks, stats, openCreateTaskModal, isLoadingTasks } = useAppContext();

  if (isLoadingTasks) {
    return (
      <div className="w-full max-w-[1440px] flex justify-center items-center h-[50vh]">
        <div className="animate-spin rounded-full h-[40px] w-[40px] border-b-2 border-[var(--color-primary)]"></div>
      </div>
    );
  }

  const statItems = [
    { label: 'Total Tasks', value: stats.total.toString().padStart(2, '0') },
    { label: 'Pending', value: stats.pending.toString().padStart(2, '0') },
    { label: 'Completed', value: stats.completed.toString().padStart(2, '0') },
  ];

  const todoTasks = tasks.filter(t => t.status === 'To Do');
  const completedTasks = tasks.filter(t => t.status === 'Completed');
  // Format date like "Tuesday, October 24th"
  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="w-full max-w-[1440px] grid grid-cols-12 gap-[24px] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="col-span-12 flex flex-col gap-[32px]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-[16px]">
          <div>
            <h2 className="text-[36px] font-bold text-[var(--color-on-surface)] tracking-[-0.02em] leading-[1.2] mb-[8px]">Good Morning, {user.name.split(' ')[0]}</h2>
            <div className="flex items-center gap-[8px] text-[var(--color-outline)] font-medium text-[14px]">
              <Calendar size={16} />
              <span>Today is {dateString}</span>
            </div>
          </div>
          <Button onClick={openCreateTaskModal} className="gap-[8px] shrink-0">
            <Plus size={18} />
            Create New Task
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[24px]">
          {statItems.map((stat, idx) => (
            <StatCard key={idx} label={stat.label} value={stat.value} />
          ))}
        </div>

        {/* Tasks Categorized */}
        <div className="flex flex-col gap-[32px]">
          {/* To Do */}
          <div>
            <div className="flex justify-between items-center mb-[16px]">
              <h3 className="text-[20px] font-semibold text-[var(--color-on-surface)] tracking-[-0.01em]">To Do ({todoTasks.length})</h3>
            </div>
            <div className="flex flex-col gap-[16px]">
              {todoTasks.map((task) => (
                <TaskCard key={task.id} {...task} />
              ))}
              {todoTasks.length === 0 && (
                <div className="text-center py-[32px] bg-[var(--color-surface)] rounded-[12px] border border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] text-[14px]">
                  No pending tasks!
                </div>
              )}
            </div>
          </div>

          {/* Completed */}
          <div>
            <div className="flex justify-between items-center mb-[16px]">
              <h3 className="text-[20px] font-semibold text-[var(--color-on-surface)] tracking-[-0.01em]">Completed ({completedTasks.length})</h3>
              <Link to="/tasks" className="text-[14px] text-[var(--color-primary)] font-medium hover:underline">View all</Link>
            </div>
            <div className="flex flex-col gap-[16px]">
              {completedTasks.map((task) => (
                <TaskCard key={task.id} {...task} />
              ))}
              {completedTasks.length === 0 && (
                <div className="text-center py-[32px] bg-[var(--color-surface)] rounded-[12px] border border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] text-[14px]">
                  No completed tasks yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
