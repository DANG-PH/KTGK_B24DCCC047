'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Category = 'Công nghệ' | 'Du lịch' | 'Ẩm thực' | 'Đời sống' | 'Khác';

export interface Post {
  id: string;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: Category;
  createdAt: string;
}

const samplePosts: Post[] = [
  {
    id: '1',
    title: 'Bắt đầu học React cho người mới',
    author: 'Phạm Hải Đăng',
    thumbnail: 'https://congnghethongtinaau.com/wp-content/uploads/2024/11/code-la-mot-mang-kien-thuc-quan-trong.jpg',
    content: 'React (còn được gọi là React.js hoặc ReactJS ) là một thư viện JavaScript để xây dựng giao diện người dùng. Nó được duy trì bởi Facebook và một cộng đồng gồm các nhà phát triển và công ty cá nhân.',
    category: 'Công nghệ',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'NestJS là gì? Tính năng hữu ích của NestJS đối với lập trình viên',
    author: 'Phạm Hải Đăng',
    thumbnail: 'https://asia-1-fileserver-2.stringee.com/0/asia-1_1_1OB62KU7V569ALL/1691035476-NestJS-la-gi.jpg',
    content: 'NestJS là một framework mã nguồn mở để phát triển ứng dụng server-side (backend applications) bằng ngôn ngữ TypeScript hoặc JavaScript. Nó được xây dựng trên cơ sở của Node.js và sử dụng các khái niệm từ TypeScript để tạo ra một môi trường phát triển hiện đại và mạnh mẽ cho việc xây dựng các ứng dụng web và API.',
    category: 'Công nghệ',
    createdAt: new Date().toISOString(),
  },
];

interface PostsContextType {
  posts: Post[];
  createPost: (data: Omit<Post, 'id' | 'createdAt'>) => void;
  updatePost: (id: string, data: Omit<Post, 'id' | 'createdAt'>) => void;
  deletePost: (id: string) => void;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const usePosts = () => {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts must be used within PostsProvider');
  return ctx;
};

export const PostsProvider = ({ children }: { children: ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>(samplePosts);

  const createPost = (data: Omit<Post, 'id' | 'createdAt'>) => {
    const newPost: Post = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const updatePost = (id: string, data: Omit<Post, 'id' | 'createdAt'>) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <PostsContext value={{ posts, createPost, updatePost, deletePost }}>
      {children}
    </PostsContext>
  );
};
