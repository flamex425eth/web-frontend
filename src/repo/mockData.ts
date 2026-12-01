export const mockCourses = [
  {
    id: 1,
    title: "СиСа 1 Курс - Cisco",
    description: "Основы сетевого администрирования и конфигурации оборудования Cisco.",
    category: "Системное администрирование",
    chaptersCount: 2,
    osType: "cisco",
    level: 1,
  },
  {
    id: 2,
    title: "СиСа 1 Курс - Windows",
    description: "Администрирование Windows Server, Active Directory и GPO.",
    category: "Системное администрирование",
    chaptersCount: 0,
    osType: "windows",
    level: 1,
  }
];

export const mockCourseDetail = {
  id: 1,
  title: "СиСа 1 Курс - Cisco",
  description: "Основы сетевого администрирования и конфигурации оборудования Cisco.",
  chapters: [
    {
      id: 1,
      title: "Введение в сети",
      tasks: [
        { id: 1, type: "text", title: "Теория: Модель OSI", tags: ["osi", "network"], body: "# Модель OSI\n\nЭто сетевая модель...", variants: null },
        { id: 2, type: "radiobutton", title: "Тест: Уровень IP", tags: ["ip", "test"], body: "К какому уровню OSI относится протокол IP?", variants: ["Канальный", "Сетевой", "Транспортный"] }
      ]
    },
    {
      id: 2,
      title: "Docker Basics",
      tasks: [
        { id: 3, type: "text", title: "P.1 Dockerfile", tags: ["dockerfile", "docker"], body: "Dockerfile - это...", variants: null },
        { id: 4, type: "checkbox", title: "Ex.3 Копирование", tags: ["docker"], body: "Какие инструкции отвечают за копирование?", variants: ["COPY", "ADD", "RUN"] }
      ]
    }
  ]
};