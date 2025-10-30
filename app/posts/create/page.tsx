'use client';
import { useRouter } from 'next/navigation';
import PostForm from '../../components/PostForm';
import { usePosts } from '../../context/PostsContext';

export default function CreatePage() {
  const { createPost } = usePosts();
  const router = useRouter();

  return (
    <div>
      <PostForm
        onSubmit={(data) => {
          createPost(data);
          alert('Đăng bài thành công!');
          router.push('/');
        }}
        onCancel={() => router.push('/')}
      />
    </div>
  );
}