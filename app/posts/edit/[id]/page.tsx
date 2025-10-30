'use client';
import { useParams, useRouter } from 'next/navigation';
import PostForm from '../../../components/PostForm';
import { usePosts } from '../../../context/PostsContext';

export default function EditPage() {
  const { id } = useParams();
  const { posts, updatePost } = usePosts();
  const router = useRouter();

  const post = posts.find((p) => p.id === id);
  if (!post) return <div>Không tìm thấy bài viết.</div>;

  return (
    <div>
      <PostForm
        initial={post}
        onSubmit={(data) => {
          updatePost(post.id, data);
          alert('Cập nhật thành công!');
          router.push(`/posts/${post.id}`);
        }}
        onCancel={() => router.push(`/posts/${post.id}`)}
        submitLabel="Cập nhật"
      />
    </div>
  );
}
