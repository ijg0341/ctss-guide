'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export const Header = () => {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white shadow-sm border-b"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <motion.h1
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold text-gray-900 hover:text-blue-600 cursor-pointer"
            >
              기후서밋 해커톤 템플릿
            </motion.h1>
          </Link>
          
          <motion.nav
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex gap-4"
          >
            <Link href="/">
              <Button variant={pathname === '/' ? 'default' : 'ghost'}>
                시작하기
              </Button>
            </Link>
            <Link href="/guide">
              <Button variant={pathname === '/guide' ? 'default' : 'ghost'}>
                데이터 가이드
              </Button>
            </Link>
          </motion.nav>
        </div>
      </div>
    </motion.header>
  );
};