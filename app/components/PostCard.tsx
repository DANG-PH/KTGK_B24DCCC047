'use client';
import { useRouter } from 'next/navigation';
import type { Post } from '../context/PostsContext';

export default function PostCard({ post, onDelete }: { post: Post; onDelete: (id: string) => void }) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.35)] transition-all duration-200 flex flex-col h-[420px]">
      <img src={post.thumbnail} alt={post.title} className="w-full h-48 object-cover" />

      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-2">
            {post.title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {post.author} • {new Date(post.createdAt).toLocaleDateString()}
          </p>
          <p className="text-gray-600 text-sm mt-2 line-clamp-2">{post.content}</p>
        </div>

        <div className="flex gap-3 mt-3">
          <button
            onClick={() => router.push(`/posts/${post.id}`)}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1.5 rounded-md transition"
          >
            Đọc thêm
          </button>
          <button
            onClick={() => confirm('Bạn có chắc muốn xóa bài viết này?') && onDelete(post.id)}
            className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1.5 rounded-md transition"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}