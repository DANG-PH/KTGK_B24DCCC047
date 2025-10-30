import './globals.css';
import { PostsProvider } from './context/PostsContext';
import Navbar from './components/Navbar';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <PostsProvider>
          <Navbar />
          <main style={{ padding: 20, maxWidth: 1000, margin: '0 auto' }}>{children}</main>
        </PostsProvider>
      </body>
    </html>
  );
}