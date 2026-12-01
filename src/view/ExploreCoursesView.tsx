// web/src/view/ExploreCoursesView.tsx
import { Link } from 'react-router-dom';
import { Book } from 'lucide-react';
import { mockCourses } from '../repo/mockData';

export default function ExploreCoursesView() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-10">
      <h1 className="text-3xl font-bold mb-8">Обзор курсов</h1>
      
      <div className="mb-4">
        <h2 className="text-sm font-bold text-muted uppercase tracking-wider mb-4">Системное администрирование</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCourses.map(course => (
            <Link to={`/courses/${course.id}`} key={course.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow block">
              <div className="bg-blue-50 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                <Book className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{course.title}</h3>
              <p className="text-muted text-sm mb-6 line-clamp-2">{course.description}</p>
              
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Book className="w-4 h-4" />
                <span>{course.chaptersCount} глав</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}