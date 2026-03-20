import { motion } from "framer-motion";

export const Greeting = () => {
  return (
    <div
      className="mx-auto mt-4 flex size-full max-w-3xl flex-col items-center justify-center px-4 md:mt-16 md:px-8"
      key="overview"
    >
      <motion.div
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6 text-5xl md:text-6xl"
        initial={{ opacity: 0, scale: 0.8 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        <span className="inline-block bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text font-black text-transparent">
          VinaAI
        </span>
      </motion.div>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="text-center font-semibold text-xl md:text-2xl"
        exit={{ opacity: 0, y: 10 }}
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.5 }}
      >
        Xin chào! 👋
      </motion.div>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-lg text-zinc-400 md:text-xl"
        exit={{ opacity: 0, y: 10 }}
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.6 }}
      >
        Tôi có thể giúp gì cho bạn hôm nay?
      </motion.div>
      <motion.div
        animate={{ opacity: 1 }}
        className="mt-4 flex flex-wrap justify-center gap-2"
        initial={{ opacity: 0 }}
        transition={{ delay: 0.8 }}
      >
        {["Viết code", "Phân tích dữ liệu", "Sáng tạo nội dung", "Giải toán"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-zinc-700 bg-zinc-800/50 px-3 py-1 text-sm text-zinc-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
          >
            {tag}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
