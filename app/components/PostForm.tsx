'use client';
import { useState } from 'react';
import type { Post, Category } from '../context/PostsContext';

const categories: Category[] = ['Công nghệ', 'Du lịch', 'Ẩm thực', 'Đời sống', 'Khác'];

export default function PostForm({
  initial = {},
  onSubmit,
  onCancel,
  submitLabel = 'Đăng bài',
}: {
  initial?: Partial<Post>;
  onSubmit: (data: Omit<Post, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
  submitLabel?: string;
}) {
  const [title, setTitle] = useState(initial.title ?? '');
  const [author, setAuthor] = useState(initial.author ?? '');
  const [thumbnail, setThumbnail] = useState(initial.thumbnail ?? '');
  const [category, setCategory] = useState<Category>((initial.category as Category) ?? 'Khác');
  const [content, setContent] = useState(initial.content ?? '');

  const handleSubmit = () => {
    if (title.length < 10) return alert('Tiêu đề ít nhất 10 ký tự');
    if (author.length < 3) return alert('Tác giả ít nhất 3 ký tự');
    if (content.length < 50) return alert('Nội dung ít nhất 50 ký tự');
    onSubmit({ title, author, thumbnail, category, content });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.2)] mt-6">
      <h2 className="text-xl font-semibold mb-4">{submitLabel === 'Đăng bài' ? ' Viết bài mới' : ' Chỉnh sửa bài viết'}</h2>

      <label className="block font-medium text-gray-700 mb-1">Tiêu đề</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block font-medium text-gray-700 mb-1">Tác giả</label>
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block font-medium text-gray-700 mb-1">URL ảnh thumbnail</label>
      <input
        value={thumbnail}
        onChange={(e) => setThumbnail(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="block font-medium text-gray-700 mb-1">Thể loại</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value as Category)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <label className="block font-medium text-gray-700 mb-1">Nội dung</label>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={10}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 font-sans mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex gap-3 mt-4">
        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
        >
          {submitLabel}
        </button>
        <button
          onClick={onCancel}
          className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg transition"
        >
          Hủy
        </button>
      </div>
    </div>
  );
}