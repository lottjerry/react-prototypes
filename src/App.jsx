import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-xl"
      >
        Ready to prototype
      </motion.div>
    </div>
  );
}
