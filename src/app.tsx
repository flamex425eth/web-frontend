// web/src/app.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './lib/Layout';
import HomeView from './view/HomeView';
import ExploreCoursesView from './view/ExploreCoursesView';
import CourseView from './view/CourseView';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomeView />} />
          <Route path="courses" element={<ExploreCoursesView />} />
          <Route path="courses/:id" element={<CourseView />} />
          {/* Заглушка для админки */}
          <Route path="admin" element={<div className="p-10 text-center text-xl text-muted">Вход в админ-панель (в разработке)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}