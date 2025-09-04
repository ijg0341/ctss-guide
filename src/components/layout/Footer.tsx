'use client';

import { motion } from 'framer-motion';

export const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-gray-50 border-t mt-auto"
    >
      <div className="container mx-auto px-4 py-6">
        <div className="text-center text-gray-600">
          <p>기후서밋 해커톤 템플릿 - 창의적인 아이디어를 실현해보세요!</p>
          <p className="text-sm mt-2">
            Built with Next.js, TypeScript, Tailwind CSS, and more
          </p>
        </div>
      </div>
    </motion.footer>
  );
};