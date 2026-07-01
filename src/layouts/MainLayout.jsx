import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { CreateTaskModal } from '../components/CreateTaskModal';
import { useAppContext } from '../context/AppContext';
import { CheckCircle2 } from 'lucide-react';

export function MainLayout() {
  const { taskModalState, toast } = useAppContext();
  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      <Sidebar />
      <main className="flex-1 flex justify-center p-[32px]">
        {/* Render child routes inside this outlet */}
        <Outlet />
      </main>
      
      {taskModalState.isOpen && <CreateTaskModal />}

      {/* Global Toast */}
      {toast.show && (
        <div className="fixed top-[24px] left-1/2 -translate-x-1/2 bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)] px-[16px] py-[12px] rounded-[8px] flex items-center gap-[8px] font-medium shadow-level-2 animate-in slide-in-from-top-4 fade-in duration-300 z-[100]">
          <CheckCircle2 size={18} />
          {toast.message}
        </div>
      )}
    </div>
  );
}
