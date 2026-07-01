import React, { useState, useMemo } from 'react';
import { TaskCard } from '../components/TaskCard';
import { Button } from '../components/Button';
import { Filter, Search, Plus, Check } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function Tasks() {
  const { tasks, openCreateTaskModal, isLoadingTasks } = useAppContext();
  
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState('All');
  
  const tabs = ['All', 'To Do', 'Completed'];
  
  if (isLoadingTasks) {
    return (
      <div className="w-full max-w-[1000px] flex justify-center items-center h-[50vh]">
        <div className="animate-spin rounded-full h-[40px] w-[40px] border-b-2 border-[var(--color-primary)]"></div>
      </div>
    );
  }
  
  // Apply all filters: Status, Search Query, and Priority
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesStatus = activeTab === 'All' || task.status === activeTab;
      const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
      
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = task.title.toLowerCase().includes(searchLower) || 
                            task.description.toLowerCase().includes(searchLower);
                            
      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [tasks, activeTab, priorityFilter, searchQuery]);

  const priorities = ['All', 'High', 'Medium', 'Low'];

  return (
    <div className="w-full max-w-[1000px] flex flex-col gap-[32px] animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-[16px]">
        <div>
          <h2 className="text-[36px] font-bold text-[var(--color-on-surface)] tracking-[-0.02em] leading-[1.2] mb-[8px]">All Tasks</h2>
          <p className="text-[var(--color-on-surface-variant)] text-[16px]">Manage and organize your workload.</p>
        </div>
        <div className="flex flex-wrap gap-[12px]">
          <div className="relative">
            <Search className="absolute left-[12px] top-[10px] text-[var(--color-outline)]" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..." 
              className="pl-[40px] pr-[16px] py-[8px] rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] text-[14px] focus:outline-none focus:border-[var(--color-primary)] w-[200px] md:w-[240px] shadow-sm transition-all"
            />
          </div>
          
          <div className="relative">
            <Button 
              variant="secondary" 
              className="gap-[8px]" 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <Filter size={16}/> 
              Filter {priorityFilter !== 'All' && `(${priorityFilter})`}
            </Button>
            
            {isFilterOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsFilterOpen(false)}></div>
                <div className="absolute right-0 mt-[8px] w-[180px] bg-[var(--color-surface)] rounded-[12px] border border-[var(--color-outline-variant)] shadow-level-2 z-50 py-[8px] animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-[16px] py-[4px] text-[12px] font-semibold text-[var(--color-outline)] uppercase tracking-wider mb-[4px]">
                    Priority
                  </div>
                  {priorities.map(p => (
                    <button
                      key={p}
                      onClick={() => {
                        setPriorityFilter(p);
                        setIsFilterOpen(false);
                      }}
                      className="w-full text-left px-[16px] py-[8px] text-[14px] text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container)] flex items-center justify-between transition-colors"
                    >
                      {p}
                      {priorityFilter === p && <Check size={16} className="text-[var(--color-primary)]" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <Button onClick={openCreateTaskModal} className="gap-[8px]">
            <Plus size={16} /> New Task
          </Button>
        </div>
      </div>

      <div className="flex gap-[8px] border-b border-[var(--color-outline-variant)] pb-[16px] overflow-x-auto">
        {tabs.map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap px-[16px] py-[8px] rounded-[8px] text-[14px] font-semibold transition-colors ${
              activeTab === tab 
                ? 'bg-[var(--color-surface-tint)] text-white shadow-sm'
                : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-[16px]">
        {filteredTasks.map((task) => (
          <TaskCard key={task.id} id={task.id} title={task.title} description={task.description} priority={task.priority} status={task.status} />
        ))}
        {filteredTasks.length === 0 && (
          <div className="text-center py-[64px] bg-[var(--color-surface)] rounded-[12px] border border-[var(--color-outline-variant)] shadow-level-1">
            <p className="text-[var(--color-on-surface-variant)] text-[16px]">No tasks found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
