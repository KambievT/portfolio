const projects = [
  {
    title: "Портфолио",
    description: "Современный сайт-визитка с анимациями и адаптивом.",
    image: "/project1.jpg",
    link: "#",
  },
  {
    title: "CRM система",
    description: "Full-stack приложение для управления клиентами.",
    image: "/project2.jpg",
    link: "#",
  },
  {
    title: "Landing Page",
    description: "Быстрый лендинг для продвижения продукта.",
    image: "/project3.jpg",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-[#EA941B] to-[#84530F] bg-clip-text text-transparent text-center">
        Мои работы
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {projects.map((project, idx) => (
          <a
            key={idx}
            href={project.link}
            className="group block rounded-2xl bg-[#1a1a1a] shadow-xl overflow-hidden border border-[#2d2d2d] hover:scale-105 hover:shadow-2xl transition-transform duration-300"
          >
            <div className="h-48 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 text-[#EA941B]">
                {project.title}
              </h3>
              <p className="text-[#b3b3b3] mb-4">{project.description}</p>
              <span className="inline-block text-sm text-[#84530F] font-bold group-hover:underline">
                Подробнее →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
