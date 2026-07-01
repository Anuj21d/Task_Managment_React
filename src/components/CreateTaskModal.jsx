import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function CreateTaskModal() {
  const { taskModalState, closeTaskModal, addTask, editTask, deleteTask } = useAppContext();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  useEffect(() => {
    if (taskModalState.mode === 'edit' && taskModalState.task) {
      setTitle(taskModalState.task.title);
      setDescription(taskModalState.task.description);
      setPriority(taskModalState.task.priority);
    } else {
      setTitle('');
      setDescription('');
      setPriority('Medium');
    }
  }, [taskModalState]);

  if (!taskModalState.isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    if (taskModalState.mode === 'edit') {
      editTask(taskModalState.task.id, { title, description, priority });
    } else {
      addTask({ title, description, priority, status: 'To Do' });
    }
    
    closeTaskModal();
  };

  const isEdit = taskModalState.mode === 'edit';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[var(--color-surface)] rounded-[16px] border border-[var(--color-outline-variant)] shadow-level-2 w-full max-w-[500px] m-[16px] animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-[24px] border-b border-[var(--color-outline-variant)]">
          <h2 className="text-[20px] font-bold text-[var(--color-on-surface)] tracking-[-0.01em]">
            {isEdit ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button onClick={closeTaskModal} className="text-[var(--color-outline)] hover:text-[var(--color-on-surface)] transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-[24px] flex flex-col gap-[20px]">
          <div className="flex flex-col gap-[8px]">
            <label className="text-[14px] font-medium text-[var(--color-on-surface)]">Task Title</label>
            <input 
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              required
              className="px-[16px] py-[10px] rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] text-[14px] focus:outline-none focus:border-[var(--color-primary)] shadow-sm"
            />
          </div>
          
          <div className="flex flex-col gap-[8px]">
            <label className="text-[14px] font-medium text-[var(--color-on-surface)]">Description</label>
            <textarea 
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add more details..."
              rows={3}
              className="px-[16px] py-[10px] rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] text-[14px] focus:outline-none focus:border-[var(--color-primary)] shadow-sm resize-none"
            />
          </div>
          
          <div className="flex flex-col gap-[8px]">
            <label className="text-[14px] font-medium text-[var(--color-on-surface)]">Priority</label>
            <div className="flex gap-[12px]">
              {['Low', 'Medium', 'High'].map(p => (
                <label key={p} className={`flex-1 flex items-center justify-center gap-[8px] py-[8px] rounded-[8px] border cursor-pointer transition-colors ${priority === p ? 'border-[var(--color-primary)] bg-[var(--color-surface-container-high)] text-[var(--color-primary)]' : 'border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)]'}`}>
                  <input 
                    type="radio" 
                    name="priority" 
                    value={p} 
                    checked={priority === p} 
                    onChange={() => setPriority(p)} 
                    className="hidden" 
                  />
                  <span className="text-[14px] font-medium">{p}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col-reverse sm:flex-row justify-between items-center mt-[16px] gap-[16px]">
            {isEdit ? (
              <button 
                type="button" 
                onClick={() => {
                  deleteTask(taskModalState.task.id);
                  closeTaskModal();
                }}
                className="text-[var(--color-error)] text-[14px] font-medium hover:underline focus:outline-none py-[8px] sm:py-[4px] px-[8px] w-full sm:w-auto text-center sm:text-left"
              >
                Delete Task
              </button>
            ) : <div className="hidden sm:block"></div>}
            
            <div className="flex gap-[12px] w-full sm:w-auto justify-end">
              <Button type="button" variant="secondary" onClick={closeTaskModal} className="flex-1 sm:flex-none">Cancel</Button>
              <Button type="submit" className="flex-1 sm:flex-none">{isEdit ? 'Save Changes' : 'Create Task'}</Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
