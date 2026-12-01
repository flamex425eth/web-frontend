// web/src/lib/Layout.tsx
import { Menu, GraduationCap } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  const isCoursePage = location.pathname.startsWith('/courses/');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Хедер */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-4 md:px-6 sticky top-0 z-50">
        <div className="flex items-center gap-4 w-full">
          {isCoursePage && (
            <button className="p-2 hover:bg-gray-100 rounded-md">
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
            <GraduationCap className="w-8 h-8" />
            <span className="hidden sm:block">EduPlatform</span>
          </Link>
          
          <nav className="ml-auto flex gap-6 text-sm font-medium text-muted">
            <Link to="/" className="hover:text-primary transition-colors">Главная</Link>
            <Link to="/courses" className="hover:text-primary transition-colors">Курсы</Link>
            <Link to="/admin" className="hover:text-primary transition-colors text-primary">Админка</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex">
        <Outlet />
      </main>
    </div>
  );
}