import { motion } from 'motion/react';

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#020617] flex flex-col items-center justify-center z-50">
      <div className="text-7xl mb-8 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
        🌻
      </div>
      <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-yellow-400"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </div>
      <div className="text-slate-400 font-mono text-xs tracking-[0.3em] mt-4">
        SYSTEM BOOTING...
      </div>
    </div>
  );
}
