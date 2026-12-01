// web/src/view/CourseView.tsx
import { useState } from 'react';
import { ChevronDown, ChevronRight, ArrowLeft } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../state/store';
import { selectTask } from '../state/courseSlice';
import { mockCourseDetail } from '../repo/mockData';

export default function CourseView() {
  const dispatch = useDispatch<AppDispatch>();
  const { currentTaskId, activeTaskType } = useSelector((state: RootState) => state.course);
  const [expandedChapters, setExpandedChapters] = useState<number[]>([1, 2]);

  const toggleChapter = (id: number) => {
    setExpandedChapters(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };

  // Находим текущее задание для отображения
  let activeTask = null;
  for (const ch of mockCourseDetail.chapters) {
    const found = ch.tasks.find(t => t.id === currentTaskId);
    if (found) { activeTask = found; break; }
  }

  return (
    <div className="flex w-full h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0 hidden md:block">
        <div className="p-6">
          <h2 className="text-xs font-bold text-muted uppercase tracking-wider mb-4">Системное Администрирование</h2>
          <div className="space-y-1">
            {mockCourseDetail.chapters.map(chapter => (
              <div key={chapter.id}>
                <button 
                  onClick={() => toggleChapter(chapter.id)}
                  className="flex items-center gap-2 w-full text-left font-medium py-2 hover:text-primary transition-colors"
                >
                  {expandedChapters.includes(chapter.id) ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                  {chapter.title}
                </button>
                
                {expandedChapters.includes(chapter.id) && (
                  <div className="ml-6 space-y-1 border-l border-gray-100 pl-2">
                    {chapter.tasks.map(task => (
                      <button
                        key={task.id}
                        onClick={() => dispatch(selectTask({ id: task.id, type: task.type }))}
                        className={`block w-full text-left py-2 px-3 text-sm rounded-md transition-colors ${
                          currentTaskId === task.id 
                            ? 'bg-blue-50 text-primary font-medium' 
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {task.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <p className="text-sm text-primary font-medium mb-2">Системное Администрирование</p>
            <h1 className="text-3xl font-bold mb-2">{mockCourseDetail.title}</h1>
            <p className="text-muted">{mockCourseDetail.description}</p>
          </div>

          {/* Placeholder / Task Area */}
          {!currentTaskId ? (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center mt-8 flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                <ArrowLeft className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Выберите задание</h3>
              <p className="text-muted">Для начала работы выберите тему в меню слева</p>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl p-8 mt-8">
              <h2 className="text-2xl font-bold mb-4">{activeTask?.title}</h2>
              <div className="flex gap-2 mb-6">
                {activeTask?.tags?.map(tag => (
                  <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-md">#{tag}</span>
                ))}
              </div>
              
              <div className="prose max-w-none text-gray-700 whitespace-pre-wrap mb-8">
                {activeTask?.body}
              </div>

              {/* Рендер интерактивной части в зависимости от типа */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="font-semibold mb-4">Проверка знаний:</h4>
                {activeTaskType === 'text' && <p>Кнопка "Далее" (реализуется позже)</p>}
                {activeTaskType === 'radiobutton' && <p>Форма с радиокнопками (реализуется позже)</p>}
                {activeTaskType === 'checkbox' && <p>Форма с чекбоксами (реализуется позже)</p>}
                {activeTaskType === 'textfield' && <p>Текстовое поле для ввода (реализуется позже)</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
