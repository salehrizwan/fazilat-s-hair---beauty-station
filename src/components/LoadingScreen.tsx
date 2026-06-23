import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-lux-bg"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col items-center text-center px-4"
          >
            <div className="relative mb-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                className="w-20 h-20 rounded-full border-2 border-dashed border-gold-300 flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-gold-500 animate-pulse" />
              </motion.div>
              <div className="absolute inset-0 w-20 h-20 rounded-full border-t-2 border-gold-500 animate-spin"></div>
            </div>
            
            <motion.h1 
              initial={{ letterSpacing: "0.1em" }}
              animate={{ letterSpacing: "0.25em" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="font-serif text-2xl md:text-3xl font-medium tracking-widest text-gold-700 font-bold mb-2 uppercase"
            >
              Fazilat's
            </motion.h1>
            
            <p className="font-mono text-xs text-lux-muted uppercase tracking-widest animate-pulse">
              Hair & Beauty Station
            </p>
            
            <div className="w-24 h-[1px] bg-gold-200 mt-4 overflow-hidden relative">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute top-0 bottom-0 w-1/2 bg-gold-500"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
