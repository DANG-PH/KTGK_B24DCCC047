'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const path = usePathname();

  const linkClass = (href: string) =>
    `transition-colors hover:text-blue-600 ${
      path === href ? 'text-blue-600 font-semibold' : 'text-gray-600'
    }`;

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className={`text-lg font-bold ${path === '/' ? 'text-blue-700' : 'text-gray-800'}`}
          >
             MyBlog
          </Link>

          <Link href="/" className={linkClass('/')}>
            Trang chủ
          </Link>

          <Link href="/posts/create" className={linkClass('/posts/create')}>
            Viết bài
          </Link>
        </div>
      </div>
    </nav>
  );
}