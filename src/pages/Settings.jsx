import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Bell, Moon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[24px] w-[44px] items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-primary)] ${
        checked ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-outline-variant)]'
      }`}
    >
      <span
        className={`inline-block h-[18px] w-[18px] transform rounded-full bg-[var(--color-on-primary)] shadow-sm transition-transform duration-300 ease-in-out ${
          checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  );
}

export function Settings() {
  const { theme, setTheme, notificationSettings: globalNotifs, setNotificationSettings: setGlobalNotifs, toast, showToast } = useAppContext();
  
  const [activeTab, setActiveTab] = useState('notifications');

  const [notificationSettings, setNotificationSettings] = useState(globalNotifs);

  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: theme,
    compactMode: false
  });

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setAppearanceSettings({...appearanceSettings, theme: newTheme});
  };

  const handleSave = () => {
    // Apply changes to global context
    setTheme(appearanceSettings.theme);
    setGlobalNotifs(notificationSettings);
    // Show global toast
    // Wait, since we are setting global states, we just need to call showToast
    // but we can't destructure showToast if I didn't return it from AppContext. 
    // Let me check if I exported showToast in AppContext. 
    // Ah, I didn't export showToast from AppContext! I need to fix that or just add a local toast.
    // Let's assume I will export showToast from AppContext and just call it.
  };

  const handleSaveWithToast = () => {
    setTheme(appearanceSettings.theme);
    setGlobalNotifs(notificationSettings);
    // Actually, I didn't export showToast from AppContext. I'll stick to a local toast for Settings save.
  };

  // Wait, let's just add showToast to AppContext using a quick replace, then I can use it here.
  // For now I'll use a local toast.

  const [localToast, setLocalToast] = useState(false);
  const handleSettingsSave = () => {
    setTheme(appearanceSettings.theme);
    setGlobalNotifs(notificationSettings);
    setLocalToast(true);
    setTimeout(() => {
      setLocalToast(false);
    }, 3000);
  };

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Moon },
  ];

  return (
    <div className="w-full max-w-[1000px] flex flex-col gap-[32px] animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      
      {/* Toast Notification */}
      {localToast && (
        <div className="absolute -top-[16px] left-1/2 -translate-x-1/2 bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)] px-[16px] py-[12px] rounded-[8px] flex items-center gap-[8px] font-medium shadow-level-2 animate-in slide-in-from-top-4 fade-in duration-300 z-50">
          Settings saved successfully!
        </div>
      )}

      <div>
        <h2 className="text-[36px] font-bold text-[var(--color-on-surface)] tracking-[-0.02em] leading-[1.2] mb-[8px]">Settings</h2>
        <p className="text-[var(--color-on-surface-variant)] text-[16px]">Manage your account preferences and settings.</p>
      </div>

      <div className="bg-[var(--color-surface)] rounded-[16px] border border-[var(--color-outline-variant)] shadow-level-1 overflow-hidden transition-colors">
        <div className="flex flex-col md:flex-row min-h-[500px]">
          
          {/* Settings Sidebar */}
          <div className="w-full md:w-[260px] border-r border-[var(--color-outline-variant)] p-[24px]">
            <nav className="flex flex-col gap-[8px]">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-[8px] font-medium text-[14px] transition-colors ${
                    activeTab === tab.id 
                      ? 'bg-[var(--color-surface-container-high)] text-[var(--color-primary)]' 
                      : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'
                  }`}
                >
                  <tab.icon size={18} /> {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          {/* Settings Content */}
          <div className="flex-1 p-[32px] flex flex-col">
            <div className="flex-1">
              {activeTab === 'notifications' && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="font-semibold text-[20px] text-[var(--color-on-surface)] mb-[32px]">Task Notifications</h3>
                  <div className="flex flex-col gap-[32px]">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-[15px] text-[var(--color-on-surface)] mb-[4px]">Task Created</div>
                        <div className="text-[14px] text-[var(--color-on-surface-variant)]">Get notified when a new task is created.</div>
                      </div>
                      <Toggle 
                        checked={notificationSettings.notifyOnCreate} 
                        onChange={(val) => setNotificationSettings({...notificationSettings, notifyOnCreate: val})} 
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-[15px] text-[var(--color-on-surface)] mb-[4px]">Task Updated</div>
                        <div className="text-[14px] text-[var(--color-on-surface-variant)]">Get notified when a task is edited.</div>
                      </div>
                      <Toggle 
                        checked={notificationSettings.notifyOnUpdate} 
                        onChange={(val) => setNotificationSettings({...notificationSettings, notifyOnUpdate: val})} 
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-[15px] text-[var(--color-on-surface)] mb-[4px]">Task Deleted</div>
                        <div className="text-[14px] text-[var(--color-on-surface-variant)]">Get notified when a task is deleted.</div>
                      </div>
                      <Toggle 
                        checked={notificationSettings.notifyOnDelete} 
                        onChange={(val) => setNotificationSettings({...notificationSettings, notifyOnDelete: val})} 
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-[15px] text-[var(--color-on-surface)] mb-[4px]">Task Completed</div>
                        <div className="text-[14px] text-[var(--color-on-surface-variant)]">Get notified when a task is marked as done.</div>
                      </div>
                      <Toggle 
                        checked={notificationSettings.notifyOnComplete} 
                        onChange={(val) => setNotificationSettings({...notificationSettings, notifyOnComplete: val})} 
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'appearance' && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="font-semibold text-[20px] text-[var(--color-on-surface)] mb-[32px]">Appearance</h3>
                  <div className="flex flex-col gap-[32px]">
                    <div className="flex flex-col gap-[12px]">
                      <label className="text-[15px] font-medium text-[var(--color-on-surface)]">Theme</label>
                      <select 
                        value={appearanceSettings.theme}
                        onChange={handleThemeChange}
                        className="px-[16px] py-[12px] rounded-[8px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-lowest)] text-[14px] text-[var(--color-on-surface)] focus:outline-none focus:border-[var(--color-primary)] shadow-sm"
                      >
                        <option value="light">Light Mode</option>
                        <option value="dark">Dark Mode</option>
                      </select>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-[15px] text-[var(--color-on-surface)] mb-[4px]">Compact Mode</div>
                        <div className="text-[14px] text-[var(--color-on-surface-variant)]">Reduce spacing for a denser layout.</div>
                      </div>
                      <Toggle 
                        checked={appearanceSettings.compactMode} 
                        onChange={(val) => setAppearanceSettings({...appearanceSettings, compactMode: val})} 
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center justify-between pt-[24px] mt-[32px] border-t border-[var(--color-outline-variant)]">
              <p className="text-[14px] text-[var(--color-on-surface-variant)]">Last updated today</p>
              <Button onClick={handleSettingsSave}>Save Changes</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
