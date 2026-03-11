import { motion } from 'motion/react';
import { X, Minus, Square } from 'lucide-react';
import { useDesktop, WindowState } from '../context/DesktopContext';
import React from 'react';

interface WindowProps {
  window: WindowState;
  children: React.ReactNode;
}

export default function Window({ window, children }: WindowProps) {
  const { closeWindow, minimizeWindow, focusWindow } = useDesktop();

  if (!window.isOpen || window.isMinimized) return null;

  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      onMouseDown={() => focusWindow(window.id)}
      style={{ zIndex: window.zIndex }}
      className="absolute top-0 left-0 w-full h-[calc(100%-3rem)] sm:top-20 sm:left-20 sm:w-[600px] sm:h-[450px] bg-slate-50 sm:rounded-lg shadow-2xl sm:border border-slate-300 flex flex-col overflow-hidden"
    >
      {/* Title Bar */}
      <div className="h-10 bg-slate-200 border-b border-slate-300 flex items-center justify-between px-3 cursor-grab active:cursor-grabbing shrink-0">
        <div className="font-medium text-slate-700 text-sm select-none">{window.title}</div>
        <div className="flex gap-2">
          <button onClick={(e) => { e.stopPropagation(); minimizeWindow(window.id); }} className="p-1 hover:bg-slate-300 rounded text-slate-600">
            <Minus size={14} />
          </button>
          <button className="p-1 hover:bg-slate-300 rounded text-slate-600 hidden sm:block">
            <Square size={12} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); closeWindow(window.id); }} className="p-1 hover:bg-red-500 hover:text-white rounded text-slate-600">
            <X size={14} />
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-hidden bg-white cursor-default flex flex-col" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex-1 overflow-auto relative">
          {children}
        </div>
        {/* Mobile Back Button */}
        <div className="sm:hidden p-3 border-t border-slate-200 bg-slate-50 mt-auto shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); closeWindow(window.id); }}
            className="w-full py-2.5 bg-slate-800 text-white rounded-md font-medium text-sm flex items-center justify-center transition-colors active:bg-slate-700"
          >
            뒤로가기
          </button>
        </div>
      </div>
    </motion.div>
  );
}
