import React, { createContext, useContext, useState } from 'react';

export type AppType = 'profile' | 'diary' | 'chat' | 'gallery' | 'browser';

export interface WindowState {
  id: string;
  type: AppType;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
}

interface DesktopContextType {
  windows: WindowState[];
  openWindow: (type: AppType, title: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
}

const DesktopContext = createContext<DesktopContextType | undefined>(undefined);

export function DesktopProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [nextZIndex, setNextZIndex] = useState(10);

  const openWindow = (type: AppType, title: string) => {
    setWindows(prev => {
      const existing = prev.find(w => w.type === type);
      if (existing) {
        return prev.map(w => w.id === existing.id ? { ...w, isMinimized: false, zIndex: nextZIndex } : w);
      }
      return [...prev, { id: Math.random().toString(36).substring(7), type, title, isOpen: true, isMinimized: false, zIndex: nextZIndex }];
    });
    setNextZIndex(prev => prev + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
  };

  const focusWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: false, zIndex: nextZIndex } : w));
    setNextZIndex(prev => prev + 1);
  };

  return (
    <DesktopContext.Provider value={{ windows, openWindow, closeWindow, minimizeWindow, focusWindow }}>
      {children}
    </DesktopContext.Provider>
  );
}

export const useDesktop = () => {
  const context = useContext(DesktopContext);
  if (!context) throw new Error('useDesktop must be used within DesktopProvider');
  return context;
};
