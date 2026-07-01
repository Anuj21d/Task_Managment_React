import React from 'react';
import { CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function TaskCard({ id, title, description, priority = 'Medium', status, className = '' }) {
  const { updateTaskStatus, deleteTask, openEditTaskModal } = useAppContext();

  const priorityColors = {
    High: 'bg-[var(--color-error)]',
    Medium: 'bg-[var(--color-primary)]',
    Low: 'bg-[var(--color-secondary)]'
  };
  
  const isCompleted = status === 'Completed';

  const handleToggle = () => {
    // If we don't have an ID, we can't update it (e.g., if used as a static mockup somewhere else without ID)
    if (id) {
      updateTaskStatus(id, isCompleted ? 'To Do' : 'Completed');
    }
  };

  return (
    <div className={`group relative bg-[var(--color-surface)] rounded-[12px] border border-[var(--color-outline-variant)] shadow-level-1 hover:shadow-level-2 transition-all duration-200 p-[20px] overflow-hidden flex items-start gap-[12px] ${isCompleted ? 'opacity-60' : ''} ${className}`}>
      {/* 12px Left Accent Border */}
      <div className={`absolute top-0 left-0 bottom-0 w-[12px] ${priorityColors[priority]}`}></div>
      
      <button onClick={handleToggle} className="pl-[8px] pt-[2px] text-[var(--color-outline)] hover:text-[var(--color-primary)] transition-colors focus:outline-none">
        {isCompleted ? <CheckCircle2 className="text-[var(--color-secondary)]" size={24} /> : <Circle size={24} />}
      </button>

      <div className={`flex-1 transition-all pr-[8px] ${isCompleted ? 'line-through text-[var(--color-on-surface-variant)] opacity-70' : ''}`}>
        <h4 className="font-semibold text-[var(--color-on-surface)] text-[16px] leading-[24px] mb-[4px]">{title}</h4>
        <p className="text-[var(--color-on-surface-variant)] text-[14px] leading-[20px]">{description}</p>
      </div>

      <div className="flex flex-row gap-[12px] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shrink-0">
        <button 
          onClick={() => openEditTaskModal({ id, title, description, priority, status })} 
          className="p-[6px] text-[var(--color-outline)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface-container-highest)] rounded-[6px] transition-colors focus:outline-none"
          title="Edit Task"
        >
          <Pencil size={18} />
        </button>
        <button 
          onClick={() => deleteTask(id)} 
          className="p-[6px] text-[var(--color-outline)] hover:text-[var(--color-error)] hover:bg-[var(--color-error-container)] hover:text-[var(--color-on-error-container)] rounded-[6px] transition-colors focus:outline-none"
          title="Delete Task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
