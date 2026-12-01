// web/src/view/HomeView.tsx
import { BookOpen, Code2, Zap, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomeView() {
  return (
    <div className="w-full flex flex-col items-center pt-20 px-4">
      <div className="bg-blue-100 p-4 rounded-2xl mb-8">
        <Rocket className="w-8 h-8 text-primary" />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-6 max-w-3xl leading-tight">
        Платформа нового поколения <br />
        для <span className="text-primary">студентов</span> и <span className="text-primary">преподавателей</span>
      </h1>
      
      <p className="text-muted text-lg text-center max-w-2xl mb-10">
        Публикуйте курсы, создавайте интерактивные задания и отслеживайте прогресс. 
        Единая экосистема для обучения с поддержкой Markdown, Docker-песочниц и автоматической проверки.
      </p>

      <div className="flex gap-4 mb-20">
        <Link to="/courses" className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          Найти курс
        </Link>
        <Link to="/admin" className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
          Я преподаватель
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl w-full pb-20">
        {[
          { icon: BookOpen, title: "Структурированные курсы", desc: "Главы, теоретические блоки и практические задания в удобном интерфейсе.", color: "text-green-500", bg: "bg-green-50" },
          { icon: Code2, title: "Разные типы задач", desc: "От простых тестов до написания кода и работы с консолью.", color: "text-purple-500", bg: "bg-purple-50" },
          { icon: Zap, title: "Быстрый старт", desc: "Импорт курсов из YAML или создание с нуля в визуальном редакторе.", color: "text-orange-500", bg: "bg-orange-50" },
        ].map((feature, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className={`${feature.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <feature.icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}