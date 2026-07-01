import React, { createContext, useContext, useState, useEffect } from 'react';
import * as taskApi from '../api/taskApi';

const AppContext = createContext();

export function AppProvider({ children }) {
  // --- STATE INITIALIZATION ---
  const [tasks, setTasks] = useState([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(true);

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('focusTask_user');
    return saved ? JSON.parse(saved) : {
      name: 'Anuj',
      initials: 'AR',
      email: 'anuj1234@example.com',
      role: 'Product Designer at Lumina',
      location: 'San Francisco, CA',
      plan: 'Pro Annual',
      renewal: 'Oct 24, 2027',
    };
  });

  const [notificationSettings, setNotificationSettings] = useState(() => {
    const saved = localStorage.getItem('focusTask_notifications');
    return saved ? JSON.parse(saved) : {
      notifyOnCreate: true,
      notifyOnUpdate: true,
      notifyOnDelete: true,
      notifyOnComplete: true
    };
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('focusTask_theme');
    return saved ? saved : 'light';
  });

  // --- LOCAL STORAGE EFFECTS ---
  // --- API DATA FETCHING ---
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setIsLoadingTasks(true);
        const data = await taskApi.getTasks();
        setTasks(data);
      } catch (error) {
        showToast('Error connecting to backend API');
      } finally {
        setIsLoadingTasks(false);
      }
    };
    fetchTasks();
  }, []);

  useEffect(() => {
    localStorage.setItem('focusTask_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('focusTask_notifications', JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  useEffect(() => {
    localStorage.setItem('focusTask_theme', theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);


  // --- GLOBAL TOAST SYSTEM ---
  const [toast, setToast] = useState({ show: false, message: '' });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3000);
  };


  // --- TASK ACTIONS ---
  // --- TASK ACTIONS ---
  const addTask = async (taskData) => {
    try {
      const newTask = await taskApi.createTask(taskData);
      setTasks([newTask, ...tasks]);
      if (notificationSettings.notifyOnCreate) {
        showToast('Task created successfully');
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Error creating task');
    }
  };

  /**
   * Updates an existing task with new data.
   * @param {number} id - The task ID
   * @param {Object} updatedData - The properties to merge into the task
   */
  const editTask = async (id, updatedData) => {
    try {
      const updatedTask = await taskApi.updateTask(id, updatedData);
      setTasks(tasks.map(task => task.id === id ? updatedTask : task));
      if (notificationSettings.notifyOnUpdate) {
        showToast('Task updated successfully');
      }
    } catch (error) {
      showToast('Error updating task');
    }
  };

  /**
   * Updates just the status of an existing task.
   * @param {number} id - The task ID
   * @param {string} newStatus - The new status ('To Do', 'Completed')
   */
  const updateTaskStatus = async (id, newStatus) => {
    try {
      const updatedTask = await taskApi.updateTask(id, { status: newStatus });
      setTasks(tasks.map(task => task.id === id ? updatedTask : task));
      if (newStatus === 'Completed' && notificationSettings.notifyOnComplete) {
        showToast('Task marked as completed');
      }
    } catch (error) {
      showToast('Error updating task status');
    }
  };

  /**
   * Deletes a task by ID.
   * @param {number} id - The task ID
   */
  const deleteTask = async (id) => {
    try {
      await taskApi.deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
      if (notificationSettings.notifyOnDelete) {
        showToast('Task deleted successfully');
      }
    } catch (error) {
      showToast('Error deleting task');
    }
  };


  // --- USER ACTIONS ---
  const updateUser = (data) => {
    setUser({ ...user, ...data });
  };


  // --- MODAL STATE ---
  // modalState: { isOpen: boolean, mode: 'create' | 'edit', task: null | object }
  const [taskModalState, setTaskModalState] = useState({ isOpen: false, mode: 'create', task: null });
  
  const openCreateTaskModal = () => setTaskModalState({ isOpen: true, mode: 'create', task: null });
  const openEditTaskModal = (task) => setTaskModalState({ isOpen: true, mode: 'edit', task });
  const closeTaskModal = () => setTaskModalState({ isOpen: false, mode: 'create', task: null });


  // --- DERIVED STATS ---
  const stats = {
    total: tasks.length,
    pending: tasks.filter(task => task.status === 'To Do').length,
    completed: tasks.filter(task => task.status === 'Completed').length,
  };

  return (
    <AppContext.Provider value={{ 
      tasks, addTask, editTask, updateTaskStatus, deleteTask, isLoadingTasks,
      user, updateUser, stats,
      taskModalState, openCreateTaskModal, openEditTaskModal, closeTaskModal,
      theme, setTheme,
      notificationSettings, setNotificationSettings,
      toast
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
