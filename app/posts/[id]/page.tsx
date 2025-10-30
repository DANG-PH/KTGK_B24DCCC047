'use client';
import { useParams, useRouter } from 'next/navigation';
import { usePosts } from '../../context/PostsContext';
import Link from 'next/link';

export default function PostDetail() {
  const { id } = useParams();
  const { posts, deletePost } = usePosts();
  const router = useRouter();

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="p-6 text-center text-gray-600">
        <p className="text-lg font-medium">Không tìm thấy bài viết.</p>
        <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deletePost(post.id);
      router.push('/');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.2)] mt-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{post.title}</h1>
      <p className="text-sm text-gray-500 mb-4">
        <span className="font-medium text-gray-700">{post.author}</span> •{' '}
        {new Date(post.createdAt).toLocaleDateString('vi-VN')} •{' '}
        <span className="italic">{post.category}</span>
      </p>

      <img
        src={post.thumbnail}
        alt={post.title}
        className="w-full h-64 md:h-80 object-cover rounded-lg mb-6"
      />

      <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{post.content}</p>

      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="px-4 py-2 bg-blue-500 text-white  rounded-lg hover:bg-blue-300 transition"
        >
          Quay lại
        </Link>

        <Link
          href={`/posts/edit/${post.id}`}
          className="px-4 py-2 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition"
        >
          Chỉnh sửa
        </Link>

        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Xóa bài
        </button>
      </div>
    </div>
  );
}