'use client';
import { useState } from 'react';
import { usePosts } from './context/PostsContext';
import PostCard from './components/PostCard';
import Link from 'next/link';

export default function PostListPage() {
  const { posts, deletePost } = usePosts();
  const [filter, setFilter] = useState('');

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto mt-6 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Danh sách bài viết <span className="text-gray-500">({posts.length})</span>
        </h1>

        <Link href="/posts/create">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow-sm transition">
            + Viết bài mới
          </button>
        </Link>
      </div>

      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Tìm theo tiêu đề..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} onDelete={deletePost} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10">
          Không có bài viết nào phù hợp.
        </p>
      )}
    </div>
  );
}