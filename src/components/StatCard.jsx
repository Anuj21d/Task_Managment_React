import React from 'react';

export function StatCard({ label, value }) {
  return (
    <div className="bg-[var(--color-surface)] p-[20px] rounded-[16px] border border-[var(--color-outline-variant)] shadow-level-1 hover:shadow-level-2 transition-all flex flex-col gap-[8px]">
      <div className="text-[14px] font-medium text-[var(--color-on-surface-variant)] tracking-[0.02em]">{label}</div>
      <div className="text-[36px] font-bold text-[var(--color-on-surface)] leading-[1.1]">{value}</div>
    </div>
  );
}
